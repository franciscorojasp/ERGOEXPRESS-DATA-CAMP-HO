/**
 * ==============================================================================
 * ERGOEXPRESS 2.0 C.A. - Backend Google Apps Script (Sincronización Móvil <-> PC)
 * ==============================================================================
 * Permite sincronización bidireccional multiusuario en tiempo real entre
 * ERGOEXPRESS 2.0 Móvil (PWA) y ERGOEXPRESS 2.0 Desktop (Excel / VBA).
 */

function doGet(e) {
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      return jsonResponse({ status: "error", message: "No active spreadsheet linked" });
    }

    initSheets(ss);

    var action = (e.parameter && e.parameter.action) || "read";
    var payload = null;

    if (e.postData && e.postData.contents) {
      try {
        payload = JSON.parse(e.postData.contents);
        if (payload.action) action = payload.action;
      } catch (err) {}
    }

    if (action === "list") {
      return jsonResponse({
        status: "success",
        action: "list",
        audits: listAudits(ss),
        serverTime: new Date().toISOString()
      });
    }

    if (action === "read" || action === "pull" || action === "pullErgoxV2") {
      var auditId = (e.parameter && e.parameter.auditId) || (payload && payload.auditId) || "DEFAULT_AUDIT";
      if (action === "pullErgoxV2") {
        var pkg = readErgoxV2Package(ss, auditId);
        return jsonResponse({ status: "success", action: "pullErgoxV2", package: pkg, serverTime: new Date().toISOString() });
      }
      var data = readAuditData(ss, auditId);
      return jsonResponse({ status: "success", action: "read", data: data, serverTime: new Date().toISOString() });
    }

    if (action === "save" || action === "sync" || action === "push") {
      if (!payload || !payload.data) {
        return jsonResponse({ status: "error", message: "No data payload provided" });
      }
      var user = payload.user || (e.parameter && e.parameter.user) || "Auditor";
      var auditId = payload.auditId || "DEFAULT_AUDIT";
      saveAuditData(ss, auditId, payload.data, user);

      if (payload.ergoxPackage) {
        saveErgoxV2Package(ss, auditId, payload.ergoxPackage, user);
      }

      logActivity(ss, auditId, user, "Sincronización ERGOEXPRESS 2.0 Móvil");
      return jsonResponse({
        status: "success",
        action: "save",
        message: "Datos sincronizados correctamente en Google Sheets",
        auditId: auditId,
        serverTime: new Date().toISOString()
      });
    }

    if (action === "sendEmail" || action === "sendActaEmail") {
      var to = (payload && payload.to) || (e.parameter && e.parameter.to);
      if (!to) {
        return jsonResponse({ status: "error", message: "Debe proporcionar correo destinatario ('to')" });
      }
      var subject = (payload && payload.subject) || "Acta de Participación ERGOEXPRESS LOPCYMAT";
      var body = (payload && payload.body) || "";
      var htmlBody = (payload && payload.htmlBody) || body;
      MailApp.sendEmail({ to: to, subject: subject, body: body, htmlBody: htmlBody });
      var u2 = (payload && payload.user) || (e.parameter && e.parameter.user) || "Auditor";
      var a2 = (payload && payload.auditId) || "DEFAULT_AUDIT";
      logActivity(ss, a2, u2, "Envío de Acta por Correo a: " + to);
      return jsonResponse({ status: "success", action: "sendEmail", message: "Acta enviada a: " + to, recipient: to, serverTime: new Date().toISOString() });
    }

    if (action === "ping") {
      return jsonResponse({ status: "success", message: "Conexión activa con ERGOEXPRESS 2.0 Backend", serverTime: new Date().toISOString() });
    }

    return jsonResponse({ status: "error", message: "Acción no reconocida: " + action });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function initSheets(ss) {
  var sheetsNeeded = [
    { name: "Empresa", headers: ["ID_Auditoria", "Razon_Social", "RIF", "Lugar_Fecha", "Puesto_Trabajo", "Puesto_Num", "Actividad_Evaluada", "Jornada_Turnos", "Ultima_Actualizacion", "Usuario"] },
    { name: "Colaboradores", headers: ["ID_Auditoria", "Num_Trabajador", "Nombre_Apellido", "Cedula", "Genero", "Fecha_Nacimiento", "Fecha_Ingreso", "Cargo", "Mano_Dominante", "Peso_Kg", "Talla_m", "FC_Reposo", "FC_Actividad", "Patologia", "Diversidad_Funcional", "Estado_Civil", "Grado_Instruccion", "Ultima_Actualizacion", "Usuario"] },
    { name: "Encuesta_43", headers: ["ID_Auditoria", "Num_Pregunta", "Modulo", "Texto_Pregunta", "Respuesta_T1", "Respuesta_T2", "Respuesta_T3", "Respuesta_T4", "Respuesta_T5", "Respuesta_T6", "Observacion_Causa", "Ultima_Actualizacion", "Usuario"] },
    { name: "Mediciones_Higienicas", headers: ["ID_Auditoria", "Tipo_Medicion", "Punto_Muestreo", "Parametro_1", "Parametro_2", "Parametro_3", "Parametro_4", "Indice_Calculado", "Criterio_Norma", "Estado_Conformidad", "Detalle_Frecuencias", "Ultima_Actualizacion", "Usuario"] },
    { name: "Acta_Firmas", headers: ["ID_Auditoria", "Num_Firmante", "Nombre_Apellido", "Cedula", "Rol_Representacion", "Estado_Firma", "Hash_Huella", "Timestamp", "Inspector_Responsable", "Registro_INPSASEL", "Estado_Bloqueo", "Usuario"] },
    { name: "Paquetes_ERGOX_V2", headers: ["ID_Auditoria", "Empresa", "Puesto", "Fecha", "REBA_Score", "Chunk_Count", "JSON_Lite", "Ultima_Actualizacion", "Usuario"] },
    { name: "Log_Sincronizacion", headers: ["Timestamp", "ID_Auditoria", "Usuario", "Accion", "IP_Cliente"] }
  ];

  sheetsNeeded.forEach(function(item) {
    var sheet = ss.getSheetByName(item.name);
    if (!sheet) {
      sheet = ss.insertSheet(item.name);
      sheet.appendRow(item.headers);
      sheet.getRange(1, 1, 1, item.headers.length).setFontWeight("bold").setBackground("#174E4F").setFontColor("#FFFFFF");
      sheet.setFrozenRows(1);
    }
  });
}

function saveErgoxV2Package(ss, auditId, pkg, user) {
  var sh = ss.getSheetByName("Paquetes_ERGOX_V2");
  if (!sh) return;
  var now = new Date().toISOString();
  // Guardar versión compacta (< 45,000 chars) compatible con límite de celda de Google Sheets (50k)
  var copyPkg = JSON.parse(JSON.stringify(pkg));
  if (copyPkg.acta && copyPkg.acta.actaPngBase64 && copyPkg.acta.actaPngBase64.length > 15000) {
    copyPkg.acta.actaPngOmittedInCloud = true;
    delete copyPkg.acta.actaPngBase64;
  }
  if (Array.isArray(copyPkg.fotos)) {
    copyPkg.fotos = copyPkg.fotos.map(function(f) {
      return { codigo: f.codigo, titulo: f.titulo, esPrincipal: !!f.esPrincipal };
    });
  }
  var jsonStr = JSON.stringify(copyPkg);
  if (jsonStr.length > 48000) {
    // Recortar si excede 48k
    if (copyPkg.acta && Array.isArray(copyPkg.acta.participantes)) {
      copyPkg.acta.participantes.forEach(function(p) {
        if (p.sigPngBase64 && p.sigPngBase64.length > 4000) delete p.sigPngBase64;
        if (p.huellaPngBase64 && p.huellaPngBase64.length > 4000) delete p.huellaPngBase64;
      });
    }
    jsonStr = JSON.stringify(copyPkg).substring(0, 48000);
  }
  var rowData = [
    auditId,
    (pkg.empresa && pkg.empresa.razonSocial) || "",
    (pkg.puestoErgo && pkg.puestoErgo.puesto) || (pkg.empresa && pkg.empresa.puesto) || "",
    (pkg.empresa && pkg.empresa.lugarFecha) || "",
    (pkg.puestoErgo && pkg.puestoErgo.rebaCampo && pkg.puestoErgo.rebaCampo.score) || "",
    1,
    jsonStr,
    now,
    user
  ];
  updateOrAppendRow(sh, auditId, rowData, 1);
}

function readErgoxV2Package(ss, auditId) {
  var sh = ss.getSheetByName("Paquetes_ERGOX_V2");
  if (!sh || sh.getLastRow() <= 1) return null;
  var rows = sh.getDataRange().getValues();
  for (var i = rows.length - 1; i >= 1; i--) {
    if (rows[i][0] == auditId || auditId === "LATEST") {
      try {
        return JSON.parse(rows[i][6]);
      } catch (e) {}
    }
  }
  return null;
}

function listAudits(ss) {
  var sh = ss.getSheetByName("Paquetes_ERGOX_V2");
  var out = [];
  if (sh && sh.getLastRow() > 1) {
    var rows = sh.getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {
      out.push({
        auditId: rows[i][0],
        empresa: rows[i][1],
        puesto: rows[i][2],
        fecha: rows[i][3],
        reba: rows[i][4],
        updatedAt: rows[i][7],
        user: rows[i][8]
      });
    }
  }
  return out;
}

function saveAuditData(ss, auditId, data, user) {
  var now = new Date().toISOString();

  if (data.empresa) {
    var sheetEmp = ss.getSheetByName("Empresa");
    var rowData = [
      auditId,
      data.empresa.razonSocial || "",
      data.empresa.rif || "",
      data.empresa.lugarFecha || "",
      data.empresa.puestoTrabajo || "",
      data.empresa.puestoNum || "",
      data.empresa.actividad || "",
      data.empresa.jornada || "",
      now,
      user
    ];
    updateOrAppendRow(sheetEmp, auditId, rowData, 1);
  }

  if (data.colaboradores && Array.isArray(data.colaboradores)) {
    var sheetCol = ss.getSheetByName("Colaboradores");
    data.colaboradores.forEach(function(col, idx) {
      var rowCol = [
        auditId,
        "Trabajador " + (idx + 1),
        col.nombre || "",
        col.cedula || "",
        col.genero || "",
        col.fechaNac || "",
        col.fechaIngreso || "",
        col.cargo || "",
        col.manoDominante || "",
        col.peso || "",
        col.talla || "",
        col.fcReposo || "",
        col.fcActividad || "",
        col.patologia || "",
        col.diversidad || "",
        col.estadoCivil || "",
        col.instruccion || "",
        now,
        user
      ];
      updateOrAppendComposite(sheetCol, auditId, "Trabajador " + (idx + 1), rowCol, 1, 2);
    });
  }

  if (data.encuesta) {
    var sheetEnc = ss.getSheetByName("Encuesta_43");
    var rowEnc = [
      auditId,
      "ENCUESTA_COMPLETA_JSON",
      "Microclima_1_43",
      JSON.stringify(data.encuesta),
      data.encuesta.t1_count || "",
      data.encuesta.t2_count || "",
      data.encuesta.t3_count || "",
      data.encuesta.t4_count || "",
      data.encuesta.t5_count || "",
      data.encuesta.t6_count || "",
      data.encuesta.causaP4 || "",
      now,
      user
    ];
    updateOrAppendComposite(sheetEnc, auditId, "ENCUESTA_COMPLETA_JSON", rowEnc, 1, 2);
  }

  if (data.mediciones) {
    var sheetMed = ss.getSheetByName("Mediciones_Higienicas");
    var rowMed = [
      auditId,
      "MEDICIONES_HIGIENICAS_CONSOLIDADO",
      "Multi_Muestreo",
      data.mediciones.tgbh || "",
      data.mediciones.luxL1 || "",
      data.mediciones.ruidoLeq || "",
      data.mediciones.dosisAcum || "",
      JSON.stringify(data.mediciones),
      "COVENIN 2254 / 2249 / 1565",
      data.mediciones.estadoGlobal || "En evaluación",
      data.mediciones.octavas ? JSON.stringify(data.mediciones.octavas) : "",
      now,
      user
    ];
    updateOrAppendComposite(sheetMed, auditId, "MEDICIONES_HIGIENICAS_CONSOLIDADO", rowMed, 1, 2);
  }

  if (data.firmas) {
    var sheetFir = ss.getSheetByName("Acta_Firmas");
    var rowFir = [
      auditId,
      data.firmas.totalFirmasRegistradas || data.firmas.totalFirmas || "0",
      data.firmas.ultimoFirmante || data.firmas.participanteActivo || "",
      data.firmas.cedulaFirmante || data.firmas.cedulaActiva || "",
      data.firmas.rolFirmante || "",
      data.firmas.firmado ? "REGISTRADO" : "PENDIENTE",
      data.firmas.hashHuella || "V-OK",
      now,
      data.firmas.inspector || "",
      data.firmas.inpsasel || "",
      data.firmas.bloqueado ? "BLOQUEADO" : "EDITABLE",
      user
    ];
    updateOrAppendComposite(sheetFir, auditId, "ACTA_CONSOLIDADA", rowFir, 1, 2);
  }
}

function updateOrAppendRow(sheet, keyVal, newRowData, keyColIndex) {
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    var keys = sheet.getRange(2, keyColIndex, lastRow - 1, 1).getValues();
    for (var i = 0; i < keys.length; i++) {
      if (keys[i][0] == keyVal) {
        sheet.getRange(i + 2, 1, 1, newRowData.length).setValues([newRowData]);
        return;
      }
    }
  }
  sheet.appendRow(newRowData);
}

function updateOrAppendComposite(sheet, key1, key2, newRowData, col1, col2) {
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    var vals = sheet.getRange(2, 1, lastRow - 1, Math.max(col1, col2)).getValues();
    for (var i = 0; i < vals.length; i++) {
      if (vals[i][col1 - 1] == key1 && vals[i][col2 - 1] == key2) {
        sheet.getRange(i + 2, 1, 1, newRowData.length).setValues([newRowData]);
        return;
      }
    }
  }
  sheet.appendRow(newRowData);
}

function readAuditData(ss, auditId) {
  var res = { empresa: {}, colaboradores: [], encuesta: {}, mediciones: {}, firmas: {} };

  var sheetEmp = ss.getSheetByName("Empresa");
  if (sheetEmp && sheetEmp.getLastRow() > 1) {
    var rows = sheetEmp.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (rows[i][0] == auditId) {
        res.empresa = {
          razonSocial: rows[i][1], rif: rows[i][2], lugarFecha: rows[i][3],
          puestoTrabajo: rows[i][4], puestoNum: rows[i][5], actividad: rows[i][6],
          jornada: rows[i][7], updatedAt: rows[i][8], updatedBy: rows[i][9]
        };
        break;
      }
    }
  }

  var sheetCol = ss.getSheetByName("Colaboradores");
  if (sheetCol && sheetCol.getLastRow() > 1) {
    var rowsCol = sheetCol.getDataRange().getValues();
    for (var j = 1; j < rowsCol.length; j++) {
      if (rowsCol[j][0] == auditId) {
        res.colaboradores.push({
          numTrabajador: rowsCol[j][1], nombre: rowsCol[j][2], cedula: rowsCol[j][3],
          genero: rowsCol[j][4], fechaNac: rowsCol[j][5], fechaIngreso: rowsCol[j][6],
          cargo: rowsCol[j][7], manoDominante: rowsCol[j][8], peso: rowsCol[j][9],
          talla: rowsCol[j][10], fcReposo: rowsCol[j][11], fcActividad: rowsCol[j][12],
          patologia: rowsCol[j][13], diversidad: rowsCol[j][14], estadoCivil: rowsCol[j][15],
          instruccion: rowsCol[j][16]
        });
      }
    }
  }

  var sheetEnc = ss.getSheetByName("Encuesta_43");
  if (sheetEnc && sheetEnc.getLastRow() > 1) {
    var rowsEnc = sheetEnc.getDataRange().getValues();
    for (var k = 1; k < rowsEnc.length; k++) {
      if (rowsEnc[k][0] == auditId && rowsEnc[k][1] == "ENCUESTA_COMPLETA_JSON") {
        try { res.encuesta = JSON.parse(rowsEnc[k][3]); } catch(e) {}
        break;
      }
    }
  }

  var sheetMed = ss.getSheetByName("Mediciones_Higienicas");
  if (sheetMed && sheetMed.getLastRow() > 1) {
    var rowsMed = sheetMed.getDataRange().getValues();
    for (var m = 1; m < rowsMed.length; m++) {
      if (rowsMed[m][0] == auditId && rowsMed[m][1] == "MEDICIONES_HIGIENICAS_CONSOLIDADO") {
        try { res.mediciones = JSON.parse(rowsMed[m][7]); }
        catch(e) { res.mediciones = { tgbh: rowsMed[m][3], lux: rowsMed[m][4], leq: rowsMed[m][5] }; }
        break;
      }
    }
  }

  var sheetFir = ss.getSheetByName("Acta_Firmas");
  if (sheetFir && sheetFir.getLastRow() > 1) {
    var rowsFir = sheetFir.getDataRange().getValues();
    for (var n = 1; n < rowsFir.length; n++) {
      if (rowsFir[n][0] == auditId) {
        res.firmas = {
          totalFirmas: rowsFir[n][1], ultimoFirmante: rowsFir[n][2], cedulaFirmante: rowsFir[n][3],
          rolFirmante: rowsFir[n][4], firmado: rowsFir[n][5] == "REGISTRADO",
          inspector: rowsFir[n][8], inpsasel: rowsFir[n][9], bloqueado: rowsFir[n][10] == "BLOQUEADO"
        };
        break;
      }
    }
  }

  return res;
}

function logActivity(ss, auditId, user, action) {
  var sheetLog = ss.getSheetByName("Log_Sincronizacion");
  if (sheetLog) {
    sheetLog.appendRow([new Date().toISOString(), auditId, user, action, ""]);
  }
}
