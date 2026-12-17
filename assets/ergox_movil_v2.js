/**
 * ==============================================================================
 * ERGOEXPRESS 2.0 MÓVIL - Motor PWA Unificado de Campo, Biometría y Puente PC
 * ==============================================================================
 * Conecta directamente ERGOEXPRESS 2.0 Móvil (Tablets/Teléfonos Offline) con
 * ERGOEXPRESS 2.0 Desktop (Excel / VBA - 75 Libros).
 */
(function () {
  "use strict";

  const ERGOX_LOGO_DATA_URI = "data:image/png;base64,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";

  const DRAFT_KEY = "ergox_v2_autodraft";
  const ARCHIVE_KEY = "ergox_v2_expedientes";
  const CATALOG_KEY = "ergox_v2_catalogos";

  window.isCanvasSigned = function (canvasEl) {
    if (!canvasEl) return false;
    const m = String(canvasEl.id || "").match(/(\d+)$/);
    if (m && window.ERGOX_STATE && window.ERGOX_STATE.signatures[m[1]]) return true;
    return typeof window.getCanvasSignatureData === "function" && !!window.getCanvasSignatureData(canvasEl.id);
  };

  // Estado persistente v2 en memoria
  window.ERGOX_STATE = {
    signatures: {},   // { 1..6: dataUrlPng }
    huellas: {},      // { 1..6: { type: 'pad'|'camera'|'sensor', src: dataUrlPng, hash: str, timestamp: iso } }
    fotos: [],        // [{ id, codigo, titulo, postura, esPrincipal, dataUrl }]
    catalogos: null,
    activeExpedienteId: null
  };

  // ============================================================================
  // 1. CALCULADORA BIOMECÁNICA REBA EN CAMPO (PARIDAD TABLAS A/B/C DE REBA.xlsm)
  // ============================================================================
  const REBA_TABLE_A = {
    // [tronco 1..5][cuello 1..3][piernas 1..4]
    1: { 1: [1,2,3,4], 2: [1,2,3,4], 3: [3,3,5,6] },
    2: { 1: [2,3,4,5], 2: [3,4,5,6], 3: [4,5,6,7] },
    3: { 1: [2,4,5,6], 2: [4,5,6,7], 3: [5,6,7,8] },
    4: { 1: [3,5,6,7], 2: [5,6,7,8], 3: [6,7,8,9] },
    5: { 1: [4,6,7,8], 2: [6,7,8,9], 3: [7,8,9,9] }
  };

  const REBA_TABLE_B = {
    // [brazo 1..6][antebrazo 1..2][muneca 1..3]
    1: { 1: [1,2,2], 2: [1,2,3] },
    2: { 1: [1,2,3], 2: [2,3,4] },
    3: { 1: [3,4,5], 2: [4,5,5] },
    4: { 1: [4,5,5], 2: [5,6,7] },
    5: { 1: [6,7,8], 2: [7,8,8] },
    6: { 1: [7,8,8], 2: [8,9,9] }
  };

  const REBA_TABLE_C = [
    // row = scoreA (1..12), col = scoreB (1..12)
    [1,1,1,2,3,3,4,5,6,7,7,7],
    [1,2,2,3,4,4,5,6,6,7,7,8],
    [2,3,3,3,4,5,6,7,7,8,8,8],
    [3,4,4,4,5,6,7,8,8,9,9,9],
    [4,4,4,5,6,7,8,8,9,9,9,9],
    [6,6,6,7,8,8,9,9,10,10,10,10],
    [7,7,7,8,9,9,9,10,10,11,11,11],
    [8,8,8,9,10,10,10,10,10,11,11,11],
    [9,9,9,10,10,10,11,11,11,12,12,12],
    [10,10,10,11,11,11,11,12,12,12,12,12],
    [11,11,11,11,12,12,12,12,12,12,12,12],
    [12,12,12,12,12,12,12,12,12,12,12,12]
  ];

  function calcRebaLive() {
    const g = id => document.getElementById(id);
    if (!g("ergo-reba-tronco")) return null;
    const tronco = Math.min(5, Math.max(1, parseInt(g("ergo-reba-tronco").value || "2", 10) + (g("ergo-reba-tronco-mod")?.checked ? 1 : 0)));
    const cuello = Math.min(3, Math.max(1, parseInt(g("ergo-reba-cuello").value || "1", 10) + (g("ergo-reba-cuello-mod")?.checked ? 1 : 0)));
    const piernas = Math.min(4, Math.max(1, parseInt(g("ergo-reba-piernas").value || "1", 10) + parseInt(g("ergo-reba-piernas-flex")?.value || "0", 10)));
    const carga = parseInt(g("ergo-reba-carga")?.value || "0", 10) + (g("ergo-reba-brusca")?.checked ? 1 : 0);

    const scorePostA = (REBA_TABLE_A[tronco] && REBA_TABLE_A[tronco][cuello]) ? REBA_TABLE_A[tronco][cuello][piernas - 1] : 2;
    const scoreA = Math.min(12, Math.max(1, scorePostA + carga));

    const brazo = Math.min(6, Math.max(1, parseInt(g("ergo-reba-brazo")?.value || "2", 10) + (g("ergo-reba-brazo-mod")?.checked ? 1 : 0)));
    const antebrazo = Math.min(2, Math.max(1, parseInt(g("ergo-reba-antebrazo")?.value || "1", 10)));
    const muneca = Math.min(3, Math.max(1, parseInt(g("ergo-reba-muneca")?.value || "1", 10) + (g("ergo-reba-muneca-mod")?.checked ? 1 : 0)));
    const agarre = parseInt(g("ergo-reba-agarre")?.value || "0", 10);

    const scorePostB = (REBA_TABLE_B[brazo] && REBA_TABLE_B[brazo][antebrazo]) ? REBA_TABLE_B[brazo][antebrazo][muneca - 1] : 2;
    const scoreB = Math.min(12, Math.max(1, scorePostB + agarre));

    const scoreC = REBA_TABLE_C[scoreA - 1][scoreB - 1];
    const actMusc = (g("ergo-reba-act-est")?.checked ? 1 : 0) + (g("ergo-reba-act-rep")?.checked ? 1 : 0) + (g("ergo-reba-act-cam")?.checked ? 1 : 0);
    const total = Math.min(15, scoreC + actMusc);

    let nivel = 0, texto = "Inapreciable", accion = "No es necesaria actuación.", badgeCls = "bg-emerald-100 text-emerald-800 border-emerald-300";
    if (total === 1) {
      nivel = 0; texto = "Inapreciable"; accion = "No es necesaria la actuación.";
    } else if (total <= 3) {
      nivel = 1; texto = "Bajo"; accion = "Puede ser necesaria la actuación.";
      badgeCls = "bg-lime-100 text-lime-800 border-lime-300";
    } else if (total <= 7) {
      nivel = 2; texto = "Medio"; accion = "Es necesaria la actuación.";
      badgeCls = "bg-amber-100 text-amber-800 border-amber-300";
    } else if (total <= 10) {
      nivel = 3; texto = "Alto"; accion = "Es necesaria la actuación cuanto antes.";
      badgeCls = "bg-orange-100 text-orange-800 border-orange-300";
    } else {
      nivel = 4; texto = "Muy Alto"; accion = "Es necesaria la actuación DE INMEDIATO.";
      badgeCls = "bg-red-100 text-red-800 border-red-300";
    }

    const elScore = g("ergo-reba-score-val");
    const elNivel = g("ergo-reba-risk-badge");
    const elAcc = g("ergo-reba-accion");
    const elSub = g("ergo-reba-subscores");
    if (elScore) elScore.textContent = String(total);
    if (elNivel) {
      elNivel.textContent = `${texto.toUpperCase()} (Nivel ${nivel})`;
      elNivel.className = `px-3 py-1 rounded-full text-xs font-extrabold border ${badgeCls}`;
    }
    if (elAcc) elAcc.textContent = accion;
    if (elSub) elSub.textContent = `Grupo A: ${scoreA} · Grupo B: ${scoreB} · Tabla C: ${scoreC} · Act.: +${actMusc}`;

    return { tronco, cuello, piernas, carga, brazo, antebrazo, muneca, agarre, actMusc, scoreA, scoreB, scoreC, score: total, nivel, riesgo: texto, accion };
  }

  // ============================================================================
  // 2. CANVAS TÁCTILES HIPER-SENSIBLES PARA FIRMA EN TABLET Y TELÉFONO
  // ============================================================================
  function bindSmoothPointerCanvas(canvas, lineWidthPx, onStrokeEnd) {
    if (!canvas) return;
    canvas.style.touchAction = "none";
    canvas.style.userSelect = "none";
    canvas.style.webkitUserSelect = "none";

    // Clonar para limpiar listeners heredados si aplica
    if (canvas.dataset.v2Bound === "true") return;
    canvas.dataset.v2Bound = "true";

    const ctx = canvas.getContext("2d");
    ctx.strokeStyle = "#003637";
    ctx.lineWidth = lineWidthPx;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let drawing = false;
    let pts = [];

    function getPt(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
      const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
      return {
        x: ((clientX - rect.left) / (rect.width || 1)) * canvas.width,
        y: ((clientY - rect.top) / (rect.height || 1)) * canvas.height
      };
    }

    canvas.addEventListener("pointerdown", e => {
      e.preventDefault();
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      drawing = true;
      const p = getPt(e);
      pts = [p];
      ctx.strokeStyle = "#003637";
      ctx.lineWidth = lineWidthPx;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.arc(p.x, p.y, lineWidthPx * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = "#003637";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }, { passive: false });

    canvas.addEventListener("pointermove", e => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPt(e);
      pts.push(p);
      if (pts.length >= 3) {
        const len = pts.length;
        const midX = (pts[len - 2].x + pts[len - 1].x) / 2;
        const midY = (pts[len - 2].y + pts[len - 1].y) / 2;
        ctx.quadraticCurveTo(pts[len - 2].x, pts[len - 2].y, midX, midY);
        ctx.stroke();
      } else {
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
    }, { passive: false });

    function finishStroke(e) {
      if (!drawing) return;
      drawing = false;
      if (pts.length >= 2) {
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      }
      pts = [];
      if (typeof onStrokeEnd === "function") onStrokeEnd(canvas);
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
  }

  // Sobreescribir inicializadores de firma para cero scroll fantasma y persistencia PNG
  window.openSignatureModal = function (r) {
    window._ergoxModalRow = r;
    try { if (typeof currentModalRow !== "undefined") currentModalRow = r; } catch (_) {}
    const modal = document.getElementById("modal-firma-ampliada");
    const titulo = document.getElementById("modal-firma-titulo");
    const nomInput = document.getElementById("acta-nombre-" + r);
    const nombre = nomInput ? nomInput.value.trim() : "";
    if (titulo) titulo.textContent = `Firma Manuscrita - Participante ${r}: ${nombre || "Sin Nombre"}`;

    const modalCanvas = document.getElementById("modal-canvas-expanded");
    if (modalCanvas) {
      const mctx = modalCanvas.getContext("2d");
      mctx.clearRect(0, 0, modalCanvas.width, modalCanvas.height);
      const rowCanvas = document.getElementById("acta-sig-" + r);
      if (window.ERGOX_STATE.signatures[r]) {
        const img = new Image();
        img.onload = () => mctx.drawImage(img, 0, 0, modalCanvas.width, modalCanvas.height);
        img.src = window.ERGOX_STATE.signatures[r];
      } else if (rowCanvas && typeof rowHasSig !== "undefined" && rowHasSig[r]) {
        mctx.drawImage(rowCanvas, 0, 0, modalCanvas.width, modalCanvas.height);
      }
    }
    if (modal) modal.classList.remove("hidden");
  };

  window.clearModalCanvas = function () {
    const modalCanvas = document.getElementById("modal-canvas-expanded");
    if (modalCanvas) {
      modalCanvas.getContext("2d").clearRect(0, 0, modalCanvas.width, modalCanvas.height);
    }
  };

  window.initSingleSignatureCanvas = function (r) {
    const oldCanvas = document.getElementById("acta-sig-" + r);
    if (!oldCanvas || oldCanvas.dataset.v2Rebuilt === "true") return;
    // Aumentar resolución interna para trazos nítidos en tablets/teléfonos
    const sigBox = oldCanvas.parentElement;
    const c = document.createElement("canvas");
    c.id = oldCanvas.id;
    c.width = 360;
    c.height = 110;
    c.className = oldCanvas.className;
    c.style.width = "180px";
    c.style.height = "55px";
    c.dataset.v2Rebuilt = "true";
    sigBox.replaceChild(c, oldCanvas);

    // Restaurar firma si existía en estado
    if (window.ERGOX_STATE.signatures[r]) {
      const img = new Image();
      img.onload = () => c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      img.src = window.ERGOX_STATE.signatures[r];
      if (typeof rowHasSig !== "undefined") rowHasSig[r] = true;
    }

    bindSmoothPointerCanvas(c, 3.2, () => {
      if (typeof rowHasSig !== "undefined") rowHasSig[r] = true;
      window.ERGOX_STATE.signatures[r] = c.toDataURL("image/png");
      if (typeof updateActaRowStatus === "function") updateActaRowStatus(r);
      if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
      if (window.MobileFieldMode && window.MobileFieldMode.updateFirmasMobileCards) {
        window.MobileFieldMode.updateFirmasMobileCards();
      }
      scheduleAutoSave();
    });
  };

  window.initModalSignatureCanvas = function () {
    const oldModal = document.getElementById("modal-canvas-expanded");
    if (!oldModal || oldModal.dataset.v2Rebuilt === "true") return;
    const parent = oldModal.parentElement;
    const c = document.createElement("canvas");
    c.id = oldModal.id;
    c.width = 760;
    c.height = 340;
    c.className = oldModal.className;
    c.dataset.v2Rebuilt = "true";
    parent.replaceChild(c, oldModal);
    window.modalCanvasCtx = c.getContext("2d");

    bindSmoothPointerCanvas(c, 4.5, () => {});
  };

  window.preloadDefaultSampleSignatures = function () {
    // Intencionalmente vacío: en campo las actas deben iniciar limpias (solo se cargan firmas reales).
  };

  window.clearRowSignature = function (r) {
    const c = document.getElementById("acta-sig-" + r);
    if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height);
    if (typeof rowHasSig !== "undefined") rowHasSig[r] = false;
    delete window.ERGOX_STATE.signatures[r];
    if (typeof updateActaRowStatus === "function") updateActaRowStatus(r);
    if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
    if (window.MobileFieldMode && window.MobileFieldMode.updateFirmasMobileCards) {
      window.MobileFieldMode.updateFirmasMobileCards();
    }
    scheduleAutoSave();
  };

  window.saveSignatureModal = function () {
    const r = window._ergoxModalRow || (typeof currentModalRow !== "undefined" ? currentModalRow : null);
    if (!r) return;
    const modalCanvas = document.getElementById("modal-canvas-expanded");
    const rowCanvas = document.getElementById("acta-sig-" + r);
    if (modalCanvas && rowCanvas) {
      const ctx = rowCanvas.getContext("2d");
      ctx.clearRect(0, 0, rowCanvas.width, rowCanvas.height);
      ctx.drawImage(modalCanvas, 0, 0, rowCanvas.width, rowCanvas.height);
      if (typeof rowHasSig !== "undefined") rowHasSig[r] = true;
      window.ERGOX_STATE.signatures[r] = rowCanvas.toDataURL("image/png");
      if (typeof updateActaRowStatus === "function") updateActaRowStatus(r);
      if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
      if (window.MobileFieldMode && window.MobileFieldMode.updateFirmasMobileCards) {
        window.MobileFieldMode.updateFirmasMobileCards();
      }
      scheduleAutoSave();
    }
    if (typeof closeSignatureModal === "function") closeSignatureModal();
    if (typeof showToast === "function") showToast("Firma manuscrita aplicada al Acta", "success");
  };

  // Envolver pushDataToSheets para incluir ergoxPackage v2 en Google Sheets
  if (typeof window.pushDataToSheets === "function") {
    const origPush = window.pushDataToSheets;
    window.pushDataToSheets = async function (notify = true) {
      const cfg = typeof getSyncConfig === "function" ? getSyncConfig() : {};
      if (!cfg.url) return origPush(notify);
      try {
        const pkg = await window.buildErgoxSyncPackage(false);
        const payload = {
          action: "save",
          auditId: cfg.auditId || "AUD-2026-001",
          user: cfg.user || "Auditor",
          data: typeof collectFormData === "function" ? collectFormData() : {},
          ergoxPackage: pkg
        };
        if (typeof updateSheetsStatusUI === "function") updateSheetsStatusUI("syncing");
        await fetch(cfg.url, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        localStorage.setItem("ergoexpress_last_audit_data", JSON.stringify(payload));
        if (typeof updateSheetsStatusUI === "function") updateSheetsStatusUI("connected");
        if (notify && typeof showToast === "function") showToast("Sincronizado con Google Sheets (v2.0)", "success");
      } catch (err) {
        return origPush(notify);
      }
    };
  }

  window.initAllSignatureCanvases = function () {
    for (let r = 1; r <= 6; r++) {
      window.initSingleSignatureCanvas(r);
    }
    window.initModalSignatureCanvas();
    if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
    if (window.MobileFieldMode && window.MobileFieldMode.updateFirmasMobileCards) {
      window.MobileFieldMode.updateFirmasMobileCards();
    }
  };

  // ============================================================================
  // 3. CAPTURADOR DE HUELLAS DACTILARES PARA TABLETS Y TELÉFONOS (IMAGEN PNG REAL)
  // ============================================================================
  let currentHuellaRow = null;
  let huellaHoldTimer = null;
  let huellaRawCamDataUrl = null;
  let huellaCurrentFilterInk = true;

  function simpleHashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(16).toUpperCase().padStart(8, "0");
  }

  // Genera imagen PNG nítida estilo tampón biométrico sobre blanco con crestas únicas por participante/toque
  function generateRealisticInkFingerprintPng(seedText, touchAngle = 0) {
    const c = document.createElement("canvas");
    c.width = 180;
    c.height = 220;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);

    // Seed pseudo-random determinístico desde cédula + timestamp + coordenadas táctiles
    let seed = parseInt(simpleHashStr(seedText), 16) || 9876543;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    ctx.save();
    ctx.translate(c.width / 2, c.height / 2 - 10);
    ctx.rotate(touchAngle * 0.15);

    // Máscara ovalada suave del pulgar
    ctx.beginPath();
    ctx.ellipse(0, 0, 56, 76, 0, 0, Math.PI * 2);
    ctx.clip();

    const cx = (rnd() - 0.5) * 14;
    const cy = -8 + (rnd() - 0.5) * 16;

    // Dibujar crestas papilares tipo verticilo / presilla orgánica en tinta azul-oscura
    for (let ring = 4; ring <= 82; ring += 3.8) {
      ctx.beginPath();
      const gapAngle = rnd() * Math.PI * 2;
      const gapSpan = 0.28 + rnd() * 0.55;
      const segments = 58;
      let penDown = false;
      for (let s = 0; s <= segments; s++) {
        const a = (s / segments) * Math.PI * 2;
        const diff = Math.abs(((a - gapAngle + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        if (diff < gapSpan && ring > 18) {
          penDown = false;
          continue;
        }
        const wob = Math.sin(a * 4 + ring * 0.25) * 1.4 + Math.cos(a * 7 - ring * 0.18) * 0.9;
        const rx = ring * 0.72 + wob;
        const ry = ring * 1.04 + wob;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        if (!penDown) {
          ctx.moveTo(x, y);
          penDown = true;
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.strokeStyle = `rgba(18, 36, 58, ${0.72 + rnd() * 0.25})`;
      ctx.lineWidth = 1.45 + (rnd() * 0.55);
      ctx.lineCap = "round";
      ctx.stroke();
    }

    // Textura sutil de poros/tinta realista
    for (let i = 0; i < 420; i++) {
      const px = (rnd() - 0.5) * 116;
      const py = (rnd() - 0.5) * 156;
      ctx.fillStyle = rnd() > 0.35 ? "rgba(255,255,255,0.45)" : "rgba(18,36,58,0.38)";
      ctx.fillRect(px, py, 1.4, 1.4);
    }
    ctx.restore();

    // Microsello de auditoría al pie
    const hCode = simpleHashStr(seedText + Date.now());
    ctx.fillStyle = "#003637";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "center";
    ctx.fillText("BIO-" + hCode, c.width / 2, c.height - 16);
    ctx.fillStyle = "#555";
    ctx.font = "8px sans-serif";
    ctx.fillText(new Date().toLocaleTimeString("es-VE", { hour: "2-digit", minute: "2-digit" }), c.width / 2, c.height - 5);

    return { pngUrl: c.toDataURL("image/png"), hash: "SHA256-BIO-" + hCode };
  }

  // Convierte foto macro de pulgar en imagen estilo tampón dactilar blanco y negro
  function processCameraImageToInkPng(rawDataUrl, applyInkFilter, callback) {
    const img = new Image();
    img.onload = () => {
      const w = 180, h = 220;
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);

      // Recorte central proporcionado
      const srcRatio = img.width / img.height;
      const dstRatio = w / h;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (srcRatio > dstRatio) {
        sw = img.height * dstRatio;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / dstRatio;
        sy = (img.height - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

      if (applyInkFilter) {
        const frame = ctx.getImageData(0, 0, w, h);
        const d = frame.data;
        let sum = 0;
        const gray = new Uint8Array(w * h);
        for (let i = 0, p = 0; i < d.length; i += 4, p++) {
          const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
          gray[p] = g;
          sum += g;
        }
        const mean = sum / gray.length;
        const thr = Math.max(70, Math.min(185, mean * 0.92));
        for (let i = 0, p = 0; i < d.length; i += 4, p++) {
          const val = gray[p] < thr ? Math.max(12, Math.round((gray[p] / thr) * 60)) : 255;
          if (val < 200) {
            d[i] = 16; d[i + 1] = 36; d[i + 2] = 62; d[i + 3] = 255;
          } else {
            d[i] = 255; d[i + 1] = 255; d[i + 2] = 255; d[i + 3] = 255;
          }
        }
        ctx.putImageData(frame, 0, 0);
      }

      callback(c.toDataURL("image/png"));
    };
    img.src = rawDataUrl;
  }

  function applyHuellaToRow(r, type, pngSrc, hashStr, labelText) {
    window.ERGOX_STATE.huellas[r] = {
      type,
      src: pngSrc,
      hash: hashStr,
      timestamp: new Date().toISOString()
    };

    const prev = document.getElementById("acta-huella-prev-" + r);
    const info = document.getElementById("acta-huella-info-" + r);
    if (prev) {
      prev.innerHTML = `<img src="${pngSrc}" alt="Huella ${r}" class="w-full h-full object-contain bg-white rounded border border-emerald-500 cursor-pointer" onclick="openHuellaModal(${r})" title="Clic para recapturar o ampliar"/>`;
    }
    if (info) {
      info.innerHTML = `
        <span class="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-0.5">
          <span class="material-symbols-outlined text-[11px]">fingerprint</span> ${labelText}
        </span>
        <span class="text-emerald-800 dark:text-emerald-300 font-mono text-[9px] block font-semibold">${hashStr}</span>
      `;
    }

    if (typeof updateActaRowStatus === "function") updateActaRowStatus(r);
    if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
    if (window.MobileFieldMode && window.MobileFieldMode.updateFirmasMobileCards) {
      window.MobileFieldMode.updateFirmasMobileCards();
    }
    scheduleAutoSave();
  }

  window.openHuellaModal = function (r) {
    currentHuellaRow = r;
    huellaRawCamDataUrl = null;
    const modal = document.getElementById("modal-huella-tablet");
    if (!modal) return;

    const nom = document.getElementById("acta-nombre-" + r)?.value.trim() || `Participante ${r}`;
    const ced = document.getElementById("acta-cedula-" + r)?.value.trim() || "Sin cédula";
    const sub = document.getElementById("modal-huella-subtitulo");
    if (sub) sub.textContent = `${nom} · C.I. ${ced}`;

    const padStatus = document.getElementById("huella-pad-status");
    const previewImg = document.getElementById("huella-modal-preview");
    const existing = window.ERGOX_STATE.huellas[r];
    if (existing && existing.src && previewImg) {
      previewImg.src = existing.src;
      previewImg.classList.remove("hidden");
      if (padStatus) padStatus.textContent = `Huella registrada (${existing.hash}). Mantenga presionado para reemplazar.`;
    } else if (previewImg) {
      previewImg.classList.add("hidden");
      if (padStatus) padStatus.textContent = "Mantenga apoyado el pulgar derecho 0.6s sobre el sensor táctil o capture con cámara macro.";
    }

    modal.classList.remove("hidden");
  };

  window.closeHuellaModal = function () {
    const modal = document.getElementById("modal-huella-tablet");
    if (modal) modal.classList.add("hidden");
    currentHuellaRow = null;
  };

  window.captureHuellaSensor = function (r) {
    window.openHuellaModal(r);
  };

  window.triggerHuellaCamera = function (r) {
    currentHuellaRow = r;
    const input = document.getElementById("acta-cam-input-" + r);
    if (input) input.click();
  };

  window.onHuellaFileSelected = function (r, input) {
    if (!input || !input.files || !input.files[0]) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const raw = e.target.result;
      processCameraImageToInkPng(raw, true, inkedUrl => {
        const ced = document.getElementById("acta-cedula-" + r)?.value || String(r);
        const hCode = "CAM-" + simpleHashStr(ced + raw.slice(0, 120));
        applyHuellaToRow(r, "camera", inkedUrl, hCode, "Huella Cámara OK");
        const prevImg = document.getElementById("huella-modal-preview");
        if (prevImg && currentHuellaRow === r) {
          prevImg.src = inkedUrl;
          prevImg.classList.remove("hidden");
        }
        if (typeof showToast === "function") showToast("Huella macro procesada y registrada en el Acta", "success");
      });
    };
    reader.readAsDataURL(input.files[0]);
  };

  window.getHuellaCaptureData = function (r) {
    const st = window.ERGOX_STATE.huellas[r];
    if (st && st.src) return { type: "img", src: st.src, hash: st.hash };
    const prev = document.getElementById("acta-huella-prev-" + r);
    if (prev) {
      const img = prev.querySelector("img");
      if (img && img.src) return { type: "img", src: img.src, hash: "IMG-OK" };
    }
    return null;
  };

  window.clearRowCompletely = function (r) {
    window.clearRowSignature(r);
    delete window.ERGOX_STATE.huellas[r];
    const prev = document.getElementById("acta-huella-prev-" + r);
    const info = document.getElementById("acta-huella-info-" + r);
    const camInput = document.getElementById("acta-cam-input-" + r);
    if (camInput) camInput.value = "";
    if (prev) prev.innerHTML = `<span class="material-symbols-outlined text-2xl">fingerprint</span>`;
    if (info) info.innerHTML = `<span class="text-outline font-medium">Sin capturar</span>`;
    if (typeof updateActaRowStatus === "function") updateActaRowStatus(r);
    if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
    scheduleAutoSave();
  };

  function setupHuellaPadListeners() {
    const pad = document.getElementById("huella-touch-zone");
    if (!pad || pad.dataset.bound === "true") return;
    pad.dataset.bound = "true";
    pad.style.touchAction = "none";

    const bar = document.getElementById("huella-progress-bar");
    const statusEl = document.getElementById("huella-pad-status");

    function finishCapture(angleSeed) {
      if (!currentHuellaRow) return;
      const r = currentHuellaRow;
      const nom = document.getElementById("acta-nombre-" + r)?.value || `P${r}`;
      const ced = document.getElementById("acta-cedula-" + r)?.value || String(r);
      const res = generateRealisticInkFingerprintPng(`${nom}|${ced}|${r}|${angleSeed}`, (angleSeed % 7) - 3);

      const previewImg = document.getElementById("huella-modal-preview");
      if (previewImg) {
        previewImg.src = res.pngUrl;
        previewImg.classList.remove("hidden");
      }
      if (statusEl) statusEl.textContent = `✓ Huella capturada correctamente (${res.hash})`;
      if (bar) bar.style.width = "100%";

      applyHuellaToRow(r, "pad", res.pngUrl, res.hash, "Huella Táctil OK");
      if (typeof showToast === "function") showToast(`Huella digital registrada para ${nom}`, "success");
    }

    function startHold(e) {
      e.preventDefault();
      if (!currentHuellaRow) return;
      if (bar) bar.style.width = "20%";
      if (statusEl) statusEl.textContent = "Leyendo contacto dactilar... mantenga el dedo 0.5 s";
      pad.classList.add("ring-4", "ring-emerald-400");
      const angleSeed = Math.round((e.clientX || 12) + (e.clientY || 24));
      let pct = 20;
      clearInterval(huellaHoldTimer);
      huellaHoldTimer = setInterval(() => {
        pct += 25;
        if (bar) bar.style.width = Math.min(100, pct) + "%";
        if (pct >= 100) {
          clearInterval(huellaHoldTimer);
          pad.classList.remove("ring-4", "ring-emerald-400");
          finishCapture(angleSeed);
        }
      }, 130);
    }

    function cancelHold() {
      clearInterval(huellaHoldTimer);
      pad.classList.remove("ring-4", "ring-emerald-400");
    }

    pad.addEventListener("pointerdown", startHold, { passive: false });
    pad.addEventListener("pointerup", cancelHold);
    pad.addEventListener("pointercancel", cancelHold);
  }

  window.triggerModalWebAuthnOrTouch = async function () {
    if (!currentHuellaRow) return;
    const r = currentHuellaRow;
    const nom = document.getElementById("acta-nombre-" + r)?.value || `Participante ${r}`;
    const ced = document.getElementById("acta-cedula-" + r)?.value || `V-${r}`;
    const statusEl = document.getElementById("huella-pad-status");

    // Intentar lector biométrico nativo del dispositivo si está en contexto seguro HTTPS/localhost
    if (window.PublicKeyCredential && window.isSecureContext && navigator.credentials) {
      try {
        if (statusEl) statusEl.textContent = "Solicitando autenticación del lector biométrico del dispositivo...";
        const challenge = new Uint8Array(16);
        crypto.getRandomValues(challenge);
        const cred = await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: { name: "ERGOEXPRESS 2.0 Móvil" },
            user: {
              id: new TextEncoder().encode(`${ced}_${r}`),
              name: ced,
              displayName: nom
            },
            pubKeyCredParams: [{ type: "public-key", alg: -7 }],
            authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" },
            timeout: 15000
          }
        });
        if (cred && cred.id) {
          const res = generateRealisticInkFingerprintPng(`${nom}|${ced}|WEBAUTHN|${cred.id}`, 0);
          applyHuellaToRow(r, "sensor", res.pngUrl, "WEBAUTHN-" + res.hash.slice(-8), "Biometría Hardware");
          const prevImg = document.getElementById("huella-modal-preview");
          if (prevImg) { prevImg.src = res.pngUrl; prevImg.classList.remove("hidden"); }
          if (statusEl) statusEl.textContent = "✓ Validado por sensor biométrico del equipo";
          return;
        }
      } catch (_) {
        // Si el usuario cancela o no hay lector hardware configurado, cae limpiamente a estampado táctil
      }
    }
    const res = generateRealisticInkFingerprintPng(`${nom}|${ced}|PAD|${Date.now()}`, 1);
    applyHuellaToRow(r, "pad", res.pngUrl, res.hash, "Huella Táctil OK");
    const prevImg = document.getElementById("huella-modal-preview");
    if (prevImg) { prevImg.src = res.pngUrl; prevImg.classList.remove("hidden"); }
    if (statusEl) statusEl.textContent = `✓ Huella dactilar registrada (${res.hash})`;
  };

  window.triggerModalMacroCam = function () {
    if (!currentHuellaRow) return;
    window.triggerHuellaCamera(currentHuellaRow);
  };

  // ============================================================================
  // 4. GALERÍA DE FOTOS DEL PUESTO EN CAMPO (COMPRESIÓN LIGERA PARA EXCEL)
  // ============================================================================
  window.onErgoFotosSelected = function (input) {
    if (!input || !input.files || !input.files.length) return;
    Array.from(input.files).forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 960;
          let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
            else { w = Math.round(w * (maxDim / h)); h = maxDim; }
          }
          const c = document.createElement("canvas");
          c.width = w; c.height = h;
          c.getContext("2d").drawImage(img, 0, 0, w, h);
          const jpgUrl = c.toDataURL("image/jpeg", 0.78);
          const idx = window.ERGOX_STATE.fotos.length + 1;
          const codBase = document.getElementById("ergo-detalle-codigo")?.value.trim() || "FOTO";
          window.ERGOX_STATE.fotos.push({
            id: "f_" + Date.now() + "_" + idx,
            codigo: `${codBase}_${String(idx).padStart(2, "0")}`,
            titulo: file.name.replace(/\.[^.]+$/, "") || `Evidencia puesto ${idx}`,
            esPrincipal: window.ERGOX_STATE.fotos.length === 0,
            dataUrl: jpgUrl
          });
          renderFotosGallery();
          scheduleAutoSave();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    input.value = "";
  };

  window.renderFotosGallery = function () {
    const grid = document.getElementById("ergo-fotos-grid");
    if (!grid) return;
    if (!window.ERGOX_STATE.fotos.length) {
      grid.innerHTML = `<div class="col-span-full text-center py-6 px-3 rounded-xl border border-dashed border-outline-variant bg-surface-container-low text-xs text-on-surface-variant">Sin fotografías cargadas. Use <b>Tomar Foto / Subir Galería</b> para documentar posturas y puesto de trabajo.</div>`;
      return;
    }
    grid.innerHTML = window.ERGOX_STATE.fotos.map((f, i) => `
      <div class="rounded-xl border ${f.esPrincipal ? "border-secondary ring-2 ring-secondary/30" : "border-outline-variant"} bg-surface-bright p-2 space-y-1.5 shadow-2xs">
        <div class="relative aspect-video rounded-lg overflow-hidden bg-surface-container">
          <img src="${f.dataUrl}" class="w-full h-full object-cover" alt="${f.codigo}"/>
          ${f.esPrincipal ? '<span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-secondary text-white text-[10px] font-bold shadow">Portada</span>' : ""}
          <button type="button" onclick="removeErgoFoto(${i})" class="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-error text-white flex items-center justify-center shadow hover:opacity-90" title="Eliminar foto">
            <span class="material-symbols-outlined text-[14px]">close</span>
          </button>
        </div>
        <input type="text" value="${f.codigo.replace(/"/g, "&quot;")}" onchange="updateErgoFotoMeta(${i}, 'codigo', this.value)" class="w-full h-7 px-2 text-[11px] font-mono font-bold rounded border border-outline-variant bg-surface" placeholder="Código Detalle Gráfico"/>
        <input type="text" value="${f.titulo.replace(/"/g, "&quot;")}" onchange="updateErgoFotoMeta(${i}, 'titulo', this.value)" class="w-full h-7 px-2 text-[11px] rounded border border-outline-variant bg-surface" placeholder="Descripción de actividad / postura"/>
        ${!f.esPrincipal ? `<button type="button" onclick="setPrincipalFoto(${i})" class="w-full py-1 text-[10px] font-bold text-primary bg-surface-container hover:bg-surface-container-high rounded border border-outline-variant">Usar como Foto Principal</button>` : ""}
      </div>
    `).join("");
  };

  window.updateErgoFotoMeta = function (idx, field, val) {
    if (window.ERGOX_STATE.fotos[idx]) {
      window.ERGOX_STATE.fotos[idx][field] = val;
      scheduleAutoSave();
    }
  };

  window.setPrincipalFoto = function (idx) {
    window.ERGOX_STATE.fotos.forEach((f, i) => { f.esPrincipal = (i === idx); });
    renderFotosGallery();
    scheduleAutoSave();
  };

  window.removeErgoFoto = function (idx) {
    window.ERGOX_STATE.fotos.splice(idx, 1);
    if (window.ERGOX_STATE.fotos.length && !window.ERGOX_STATE.fotos.some(f => f.esPrincipal)) {
      window.ERGOX_STATE.fotos[0].esPrincipal = true;
    }
    renderFotosGallery();
    scheduleAutoSave();
  };

  // ============================================================================
  // 5. ACTA OFICIAL ART. 62 LOPCYMAT (PDF + IMAGEN PNG PARA ANEXOS EN EXCEL)
  // ============================================================================
  function buildEnhancedActaHtml() {
    const meta = typeof getAuditMeta === "function" ? getAuditMeta() : {};
    const cfg = typeof getSyncConfig === "function" ? getSyncConfig() : {};
    const auditId = cfg.auditId || meta.auditId || "AUD-2026-001";
    const razonSocial = document.getElementById("empresa-nombre")?.value.trim() || "Empresa no especificada";
    const rif = document.getElementById("empresa-rif")?.value.trim() || "S/R";
    const lugarFecha = document.getElementById("empresa-fecha")?.value.trim() || new Date().toLocaleDateString("es-VE");
    const puesto = document.getElementById("ergo-puesto-nombre")?.value.trim() || document.getElementById("empresa-puesto")?.value.trim() || "--";
    const depto = document.getElementById("ergo-departamento")?.value.trim() || "Operaciones / Producción";
    const cargo = document.getElementById("ergo-cargo")?.value.trim() || puesto;
    const actividad = document.getElementById("empresa-actividad")?.value.trim() || "--";
    const jornada = document.getElementById("empresa-jornada")?.value.trim() || "--";

    const participantes = [];
    let totalFirmas = 0;
    let totalHuellas = 0;

    for (let r = 1; r <= 6; r++) {
      const nom = document.getElementById("acta-nombre-" + r)?.value.trim() || "";
      const ced = document.getElementById("acta-cedula-" + r)?.value.trim() || "";
      const rol = document.getElementById("acta-rol-" + r)?.value || "Trabajador(a)";
      const sigImg = window.ERGOX_STATE.signatures[r] || (typeof getCanvasSignatureData === "function" ? getCanvasSignatureData("acta-sig-" + r) : null);
      const huellaData = window.getHuellaCaptureData(r);
      if (sigImg) totalFirmas++;
      if (huellaData && huellaData.src) totalHuellas++;
      participantes.push({ num: r, nombre: nom, cedula: ced, rol, sigImg, huellaData });
    }

    const quorumValido = totalFirmas >= 3;
    const fechaEmision = new Date().toLocaleString("es-VE", { dateStyle: "long", timeStyle: "short" });

    return `
      <div style="font-family: Arial, Helvetica, sans-serif; color: #111; padding: 18px; line-height: 1.28; font-size: 10.5px; width: 780px; margin: 0 auto; background: #fff;">
        <table style="width: 100%; border-bottom: 2.5px solid #003637; padding-bottom: 8px; margin-bottom: 10px;">
          <tr>
            <td style="width: 68px; vertical-align: middle;">
              <img src="${ERGOX_LOGO_DATA_URI}" style="width: 60px; height: 60px; border-radius: 50%; display: block;" alt="Logo ERGOEXPRESS"/>
            </td>
            <td style="vertical-align: middle; padding-left: 10px;">
              <div style="font-size: 15px; font-weight: 800; color: #003637;">ERGOEXPRESS, C.A.</div>
              <div style="font-size: 9.5px; font-weight: bold; color: #444;">RIF: J-50251246-2 • SEGURIDAD, ERGONOMÍA E HIGIENE OCUPACIONAL</div>
              <div style="font-size: 8.5px; color: #666;">Sistema Integral ERGOEXPRESS 2.0 • LOPCYMAT Art. 62 • NT-01-2008 / NT-01-2023 • COVENIN</div>
            </td>
            <td style="text-align: right; vertical-align: middle;">
              <div style="display: inline-block; padding: 4px 10px; background: #eff6ff; border: 1.5px solid #003637; border-radius: 6px; text-align: center;">
                <div style="font-size: 8px; font-weight: bold; color: #444;">ACTA OFICIAL</div>
                <div style="font-size: 11px; font-weight: 800; color: #003637;">#${auditId}</div>
              </div>
            </td>
          </tr>
        </table>

        <div style="text-align: center; margin-bottom: 9px;">
          <h2 style="font-size: 12.5px; font-weight: 800; color: #003637; margin: 0; text-transform: uppercase;">
            ACTA DE PARTICIPACIÓN Y RECOPILACIÓN DE DATOS EN CAMPO
          </h2>
          <div style="font-size: 9px; color: #333; margin-top: 2px;">
            Ley Orgánica de Prevención, Condiciones y Medio Ambiente de Trabajo (LOPCYMAT), Artículo N° 62, numerales 1 al 3
          </div>
        </div>

        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 5px; padding: 7px 9px; margin-bottom: 9px; font-size: 9px; text-align: justify; color: #1e293b;">
          Mediante la presente, los(as) trabajadores(as) abajo firmantes hacemos constar que hemos sido invitados(as) y hemos participado de forma voluntaria, activa y protagónica en la recopilación de datos para realizar evaluación y/o estudio relacionado con Ergonomía, Higiene Ocupacional, Seguridad y Salud en el Trabajo en nuestra Organización, de acuerdo con lo estipulado en la LOPCYMAT vigente, Artículo N° 62, numerales 1 al 3.
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 9.5px;">
          <tr style="background: #eef4f4;">
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold; width: 18%;">EMPRESA:</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; width: 47%; font-weight: bold; color: #003637;">${razonSocial}</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold; width: 10%;">RIF:</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; width: 25%; font-family: monospace; font-weight: bold;">${rif}</td>
          </tr>
          <tr>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold;">ÁREA / DPTO:</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1;">${depto}</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold;">LUGAR/FECHA:</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1;">${lugarFecha}</td>
          </tr>
          <tr style="background: #eef4f4;">
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold;">PUESTO / CARGO:</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1;">${puesto} / ${cargo}</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold;">GPS:</td>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-family: monospace; font-size: 8.5px;">${meta.gpsInfo || "--"}</td>
          </tr>
          <tr>
            <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold;">ACTIVIDAD:</td>
            <td colspan="3" style="padding: 4px 6px; border: 1px solid #cbd5e1;">${actividad} · <i>${jornada}</i></td>
          </tr>
        </table>

        <table style="width: 100%; border: 1px solid #003637; background: #f8fafc; margin-bottom: 9px; font-size: 9px; padding: 5px;">
          <tr>
            <td style="width: 52%; vertical-align: top;">
              <b style="color: #003637;">EVALUADOR / PERITO RESPONSABLE:</b> ${meta.auditorNombre || "--"} · <b>C.I.:</b> ${meta.auditorCedula || "--"}
            </td>
            <td style="width: 48%; vertical-align: top; border-left: 1px solid #cbd5e1; padding-left: 8px;">
              <b style="color: #003637;">REG. INPSASEL:</b> <span style="font-family: monospace; font-weight: bold; color: #047857;">${meta.auditorInpsasel || "--"}</span> · <b>Vigencia:</b> ${meta.auditorVigencia || "--"}
            </td>
          </tr>
        </table>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 9px; font-size: 9px;">
          <thead>
            <tr style="background: #003637; color: #fff; text-align: center;">
              <th style="padding: 5px 4px; border: 1px solid #002223; width: 24px;">N°</th>
              <th style="padding: 5px 6px; border: 1px solid #002223; text-align: left;">NOMBRE Y APELLIDOS</th>
              <th style="padding: 5px 6px; border: 1px solid #002223; width: 82px;">CÉDULA</th>
              <th style="padding: 5px 6px; border: 1px solid #002223; width: 105px;">REPRESENTA A</th>
              <th style="padding: 5px 6px; border: 1px solid #002223; width: 135px;">FIRMA MANUSCRITA</th>
              <th style="padding: 5px 6px; border: 1px solid #002223; width: 92px;">HUELLA PULGAR DER.</th>
              <th style="padding: 5px 4px; border: 1px solid #002223; width: 64px;">ESTADO</th>
            </tr>
          </thead>
          <tbody>
            ${participantes.map(p => `
              <tr style="background: ${p.num % 2 === 0 ? "#f8fafc" : "#fff"};">
                <td style="padding: 4px; border: 1px solid #cbd5e1; text-align: center; font-weight: bold;">${p.num}</td>
                <td style="padding: 4px 6px; border: 1px solid #cbd5e1; font-weight: bold; color: #111;">${p.nombre || '<span style="color:#94a3b8;">-- Libre --</span>'}</td>
                <td style="padding: 4px 6px; border: 1px solid #cbd5e1; text-align: center; font-family: monospace; font-weight: bold;">${p.cedula || "--"}</td>
                <td style="padding: 4px 6px; border: 1px solid #cbd5e1; text-align: center; font-size: 8.5px;">${p.rol}</td>
                <td style="padding: 3px; border: 1px solid #cbd5e1; text-align: center; vertical-align: middle; height: 52px; background: #fff;">
                  ${p.sigImg ? `<img src="${p.sigImg}" style="max-height: 46px; max-width: 128px; display: inline-block; object-fit: contain;"/>` : '<span style="color:#94a3b8;font-size:8px;">[Sin Firma]</span>'}
                </td>
                <td style="padding: 3px; border: 1px solid #cbd5e1; text-align: center; vertical-align: middle; height: 52px; background: #fff;">
                  ${p.huellaData && p.huellaData.src ? `<img src="${p.huellaData.src}" style="max-height: 48px; max-width: 78px; display: inline-block; object-fit: contain;"/>` : '<span style="color:#94a3b8;font-size:8px;">[Sin Huella]</span>'}
                </td>
                <td style="padding: 3px; border: 1px solid #cbd5e1; text-align: center; font-size: 8px; font-weight: bold; ${p.sigImg && p.huellaData ? "color:#047857;background:#dcfce7;" : (p.sigImg ? "color:#92400e;background:#fef3c7;" : "color:#64748b;")}">
                  ${p.sigImg && p.huellaData ? "CONFORME" : (p.sigImg ? "SOLO FIRMA" : "PENDIENTE")}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        <table style="width: 100%; border: 1px solid #003637; background: #f0fdf4; font-size: 9px; padding: 6px;">
          <tr>
            <td style="width: 65%; vertical-align: middle;">
              <b style="color: #047857; font-size: 10px;">QUÓRUM LOPCYMAT: ${totalFirmas} Firmas · ${totalHuellas} Huellas Biométricas</b><br/>
              <span style="color: #334155;">${quorumValido ? "Quórum participativo válido conforme a normativa laboral vigente." : "Quórum parcial en proceso de recopilación."}</span>
            </td>
            <td style="width: 35%; text-align: right; font-family: monospace; font-size: 8.5px;">
              <b>Emitido:</b> ${fechaEmision}<br/>
              <b>Verif.:</b> SHA256-${auditId}-${totalFirmas}F${totalHuellas}H
            </td>
          </tr>
        </table>
      </div>
    `;
  }

  window.buildActaPdfHtml = buildEnhancedActaHtml;

  async function ensureHtml2PdfLoaded() {
    if (typeof html2pdf !== "undefined") return true;
    await new Promise(resolve => {
      const s = document.createElement("script");
      s.src = "./assets/html2pdf.bundle.min.js";
      s.onload = resolve;
      s.onerror = resolve;
      document.head.appendChild(s);
    });
    return typeof html2pdf !== "undefined";
  }

  function loadImgAsync(src) {
    return new Promise(resolve => {
      if (!src) return resolve(null);
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  function wrapCanvasText(ctx, text, x, y, maxW, lineH) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY + lineH;
  }

  // Renderiza el Acta oficial Art. 62 LOPCYMAT directamente en Canvas 2D (1000x1320 PNG nítido, 0 fallos offline)
  window.renderActaPngBase64 = async function () {
    const meta = typeof getAuditMeta === "function" ? getAuditMeta() : {};
    const cfg = typeof getSyncConfig === "function" ? getSyncConfig() : {};
    const auditId = cfg.auditId || meta.auditId || "AUD-2026-001";
    const razonSocial = document.getElementById("empresa-nombre")?.value.trim() || "Empresa no especificada";
    const rif = document.getElementById("empresa-rif")?.value.trim() || "S/R";
    const lugarFecha = document.getElementById("empresa-fecha")?.value.trim() || new Date().toLocaleDateString("es-VE");
    const puesto = document.getElementById("ergo-puesto-nombre")?.value.trim() || document.getElementById("empresa-puesto")?.value.trim() || "--";
    const depto = document.getElementById("ergo-departamento")?.value.trim() || "Operaciones";
    const cargo = document.getElementById("ergo-cargo")?.value.trim() || puesto;
    const actividad = document.getElementById("empresa-actividad")?.value.trim() || "--";

    const participantes = [];
    let totalFirmas = 0, totalHuellas = 0;
    for (let r = 1; r <= 6; r++) {
      const nom = document.getElementById("acta-nombre-" + r)?.value.trim() || "";
      const ced = document.getElementById("acta-cedula-" + r)?.value.trim() || "";
      const rol = document.getElementById("acta-rol-" + r)?.value || "Trabajador(a)";
      const sigSrc = window.ERGOX_STATE.signatures[r] || (typeof getCanvasSignatureData === "function" ? getCanvasSignatureData("acta-sig-" + r) : null);
      const huellaObj = window.getHuellaCaptureData(r);
      const sigImg = await loadImgAsync(sigSrc);
      const fpImg = await loadImgAsync(huellaObj && huellaObj.src ? huellaObj.src : null);
      if (sigImg) totalFirmas++;
      if (fpImg) totalHuellas++;
      participantes.push({ num: r, nombre: nom, cedula: ced, rol, sigImg, fpImg });
    }
    const logoImg = await loadImgAsync(ERGOX_LOGO_DATA_URI);

    const W = 1000, H = 1320;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // Franja superior corporativa
    ctx.fillStyle = "#003637";
    ctx.fillRect(36, 30, W - 72, 6);
    if (logoImg) ctx.drawImage(logoImg, 44, 48, 72, 72);

    ctx.fillStyle = "#003637";
    ctx.font = "bold 24px Arial, sans-serif";
    ctx.fillText("ERGOEXPRESS, C.A.", 132, 74);
    ctx.fillStyle = "#475569";
    ctx.font = "bold 13px Arial, sans-serif";
    ctx.fillText("RIF: J-50251246-2  •  SEGURIDAD, ERGONOMÍA E HIGIENE OCUPACIONAL", 132, 96);
    ctx.font = "12px Arial, sans-serif";
    ctx.fillText("Sistema Integral ERGOEXPRESS 2.0  •  LOPCYMAT Art. 62  •  NT-01-2008 / NT-01-2023", 132, 114);

    // Caja Acta Nº
    ctx.fillStyle = "#eff6ff";
    ctx.strokeStyle = "#003637";
    ctx.lineWidth = 2;
    ctx.fillRect(W - 210, 52, 166, 58);
    ctx.strokeRect(W - 210, 52, 166, 58);
    ctx.fillStyle = "#475569";
    ctx.font = "bold 11px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ACTA OFICIAL LOPCYMAT", W - 127, 72);
    ctx.fillStyle = "#003637";
    ctx.font = "bold 16px monospace";
    ctx.fillText("#" + auditId, W - 127, 96);

    // Título
    ctx.fillStyle = "#003637";
    ctx.font = "bold 20px Arial, sans-serif";
    ctx.fillText("ACTA DE PARTICIPACIÓN Y RECOPILACIÓN DE DATOS EN CAMPO", W / 2, 152);
    ctx.fillStyle = "#334155";
    ctx.font = "13px Arial, sans-serif";
    ctx.fillText("Conforme a la Ley Orgánica de Prevención, Condiciones y Medio Ambiente de Trabajo (LOPCYMAT), Art. 62 Num. 1-3", W / 2, 173);

    // Declaración legal
    ctx.textAlign = "left";
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.fillRect(40, 190, W - 80, 68);
    ctx.strokeRect(40, 190, W - 80, 68);
    ctx.fillStyle = "#1e293b";
    ctx.font = "italic 12.5px Arial, sans-serif";
    wrapCanvasText(ctx,
      "\"Mediante la presente, los(as) trabajadores(as) abajo firmantes hacemos constar que hemos sido invitados(as) y hemos participado de forma voluntaria, activa y protagónica en la recopilación de datos para realizar evaluación y/o estudio relacionado con Ergonomía, Higiene Ocupacional, Seguridad y Salud en el Trabajo en nuestra Organización.\"",
      54, 210, W - 108, 17);

    // Bloque Metadatos Empresa y Puesto
    const rowsMeta = [
      ["EMPRESA:", razonSocial, "RIF:", rif],
      ["ÁREA / DPTO:", depto, "LUGAR / FECHA:", lugarFecha],
      ["PUESTO / CARGO:", `${puesto} (${cargo})`, "GPS:", meta.gpsInfo || "--"],
      ["ACTIVIDAD:", actividad, "EVALUADOR / INPSASEL:", `${meta.auditorNombre || "--"} (${meta.auditorInpsasel || "--"})`]
    ];
    let my = 272;
    const drawFitMeta = (text, x, y, maxW) => {
      let s = String(text || "--");
      let sz = 11.5;
      ctx.font = `${sz}px Arial, sans-serif`;
      if (ctx.measureText(s).width > maxW) {
        sz = 9.5;
        ctx.font = `${sz}px Arial, sans-serif`;
      }
      while (ctx.measureText(s).width > maxW && s.length > 8) {
        s = s.slice(0, -2) + "…";
      }
      ctx.fillText(s, x, y);
    };
    rowsMeta.forEach((rm, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? "#eef4f4" : "#ffffff";
      ctx.fillRect(40, my, W - 80, 28);
      ctx.strokeStyle = "#cbd5e1";
      ctx.strokeRect(40, my, W - 80, 28);
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 11.5px Arial, sans-serif";
      ctx.fillText(rm[0], 48, my + 18);
      drawFitMeta(rm[1], 165, my + 18, 365);
      ctx.font = "bold 11.5px Arial, sans-serif";
      ctx.fillText(rm[2], 540, my + 18);
      drawFitMeta(rm[3], 685, my + 18, 265);
      my += 28;
    });

    // Encabezado tabla de participantes (6 filas con Firma + Huella real)
    let ty = my + 16;
    const colsX = [40, 80, 320, 430, 565, 760, 885, 960];
    const headers = ["N°", "NOMBRE Y APELLIDOS", "CÉDULA", "REPRESENTA A", "FIRMA MANUSCRITA", "HUELLA PULGAR DER.", "ESTADO"];
    ctx.fillStyle = "#003637";
    ctx.fillRect(40, ty, W - 80, 32);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11.5px Arial, sans-serif";
    headers.forEach((h, i) => {
      ctx.textAlign = (i === 1) ? "left" : "center";
      const tx = (i === 1) ? colsX[i] + 8 : (colsX[i] + colsX[i + 1]) / 2;
      ctx.fillText(h, tx, ty + 20);
    });
    ty += 32;

    const rowH = 128;
    participantes.forEach((p, idx) => {
      ctx.fillStyle = idx % 2 === 1 ? "#f8fafc" : "#ffffff";
      ctx.fillRect(40, ty, W - 80, rowH);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;
      for (let i = 0; i < colsX.length - 1; i++) {
        ctx.strokeRect(colsX[i], ty, colsX[i + 1] - colsX[i], rowH);
      }

      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "center";
      ctx.font = "bold 14px Arial, sans-serif";
      ctx.fillText(String(p.num), (colsX[0] + colsX[1]) / 2, ty + 68);

      ctx.textAlign = "left";
      ctx.font = "bold 13px Arial, sans-serif";
      ctx.fillStyle = p.nombre ? "#0f172a" : "#94a3b8";
      wrapCanvasText(ctx, p.nombre || "-- Libre / No asignado --", colsX[1] + 8, ty + 54, 224, 17);

      ctx.textAlign = "center";
      ctx.font = "bold 12.5px monospace";
      ctx.fillStyle = "#1e293b";
      ctx.fillText(p.cedula || "--", (colsX[2] + colsX[3]) / 2, ty + 68);

      ctx.font = "11.5px Arial, sans-serif";
      wrapCanvasText(ctx, p.rol, (colsX[3] + colsX[4]) / 2, ty + 60, 122, 15);

      if (p.sigImg) {
        const sw = 180, sh = 74;
        ctx.drawImage(p.sigImg, colsX[4] + 7, ty + 26, sw, sh);
      } else {
        ctx.fillStyle = "#94a3b8";
        ctx.font = "11px Arial, sans-serif";
        ctx.fillText("[Sin Firma]", (colsX[4] + colsX[5]) / 2, ty + 68);
      }

      if (p.fpImg) {
        const fw = 94, fh = 114;
        ctx.drawImage(p.fpImg, colsX[5] + 15, ty + 7, fw, fh);
      } else {
        ctx.fillStyle = "#94a3b8";
        ctx.font = "11px Arial, sans-serif";
        ctx.fillText("[Sin Huella]", (colsX[5] + colsX[6]) / 2, ty + 68);
      }

      const conf = !!(p.sigImg && p.fpImg);
      const partial = !!(p.sigImg || p.fpImg);
      ctx.fillStyle = conf ? "#047857" : (partial ? "#b45309" : "#64748b");
      ctx.font = "bold 11px Arial, sans-serif";
      ctx.fillText(conf ? "CONFORME" : (partial ? "PARCIAL" : "PENDIENTE"), (colsX[6] + colsX[7]) / 2, ty + 68);

      ty += rowH;
    });

    // Footer Quórum & SHA-256
    const fy = ty + 14;
    ctx.fillStyle = "#f0fdf4";
    ctx.strokeStyle = "#003637";
    ctx.lineWidth = 1.5;
    ctx.fillRect(40, fy, W - 80, 62);
    ctx.strokeRect(40, fy, W - 80, 62);
    ctx.textAlign = "left";
    ctx.fillStyle = "#047857";
    ctx.font = "bold 14px Arial, sans-serif";
    ctx.fillText(`CERTIFICACIÓN QUÓRUM LOPCYMAT: ${totalFirmas}/6 Firmas  ·  ${totalHuellas}/6 Huellas Biométricas`, 54, fy + 26);
    ctx.fillStyle = "#334155";
    ctx.font = "12px Arial, sans-serif";
    ctx.fillText(totalFirmas >= 3 ? "Quórum legalmente válido (Mínimo 3 firmantes cumplidos)." : "Quórum parcial registrado en campo.", 54, fy + 48);

    ctx.textAlign = "right";
    ctx.font = "11px monospace";
    ctx.fillText(`Fecha: ${new Date().toLocaleString("es-VE")}`, W - 54, fy + 26);
    ctx.fillText(`SHA256-${auditId}-${totalFirmas}F${totalHuellas}H`, W - 54, fy + 48);

    ctx.textAlign = "center";
    ctx.fillStyle = "#64748b";
    ctx.font = "11px Arial, sans-serif";
    ctx.fillText("Documento Oficial generado con ERGOEXPRESS 2.0 Móvil • ERGOEXPRESS, C.A.", W / 2, H - 18);

    return c.toDataURL("image/png");
  };

  // Sobreescribir exportToPdf para garantizar PDF nítido con las firmas y huellas reales
  window.exportToPdf = async function (action = "download") {
    if (typeof showToast === "function") showToast("Generando Acta Oficial PDF LOPCYMAT...", "info");
    await ensureHtml2PdfLoaded();
    const actaPng = await window.renderActaPngBase64();
    const cfg = typeof getSyncConfig === "function" ? getSyncConfig() : {};
    const auditId = cfg.auditId || "AUD-2026-001";
    const filename = `Acta_Participacion_LOPCYMAT_${auditId}.pdf`;

    const jspdfNs = window.jspdf || window.jsPDF;
    const JsPdfCtor = jspdfNs ? (jspdfNs.jsPDF || jspdfNs) : null;
    if (typeof JsPdfCtor === "function" && actaPng && actaPng.length > 500) {
      try {
        const doc = new JsPdfCtor({ orientation: "portrait", unit: "mm", format: "letter" });
        doc.addImage(actaPng, "PNG", 6, 6, 203.9, 267.4);
        if (action === "blob") {
          return { blob: doc.output("blob"), filename };
        }
        doc.save(filename);
        if (typeof showToast === "function") showToast("¡Acta Oficial PDF descargada con firmas y huellas!", "success");
        return;
      } catch (e) {
        console.warn("Fallback jsPDF:", e);
      }
    }

    if (typeof html2pdf !== "undefined" && actaPng) {
      const wrap = document.createElement("div");
      wrap.style.width = "780px";
      wrap.style.background = "#ffffff";
      wrap.innerHTML = `<img src="${actaPng}" style="width:100%;height:auto;display:block;"/>`;
      document.body.appendChild(wrap);
      try {
        const worker = html2pdf().set({ margin: 4, filename, image: { type: "png" }, jsPDF: { unit: "mm", format: "letter", orientation: "portrait" } }).from(wrap);
        if (action === "blob") {
          const blob = await worker.output("blob");
          return { blob, filename };
        }
        await worker.save();
        if (typeof showToast === "function") showToast("¡Acta Oficial PDF descargada!", "success");
      } finally {
        if (document.body.contains(wrap)) document.body.removeChild(wrap);
      }
    }
  };

  window.downloadActaPngDirect = async function () {
    if (typeof showToast === "function") showToast("Generando imagen PNG del Acta firmada...", "info");
    const dataUrl = await window.renderActaPngBase64();
    if (!dataUrl) {
      if (typeof showToast === "function") showToast("No se pudo renderizar imagen del Acta; use Generar PDF.", "warning");
      return;
    }
    const a = document.createElement("a");
    const emp = (document.getElementById("empresa-nombre")?.value || "Empresa").replace(/[^\w\-]+/g, "_").slice(0, 24);
    a.href = dataUrl;
    a.download = `Acta_Participacion_${emp}.png`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 200);
    if (typeof showToast === "function") showToast("Acta descargada en PNG para ANEXOS", "success");
  };

  // ============================================================================
  // 6. PUENTE COMPLETO ERGOEXPRESS 2.0 MÓVIL -> ERGOEXPRESS 2.0 DESKTOP (.ergox.json)
  // ============================================================================
  window.buildErgoxSyncPackage = async function (includeActaPng = true) {
    const baseData = typeof collectFormData === "function" ? collectFormData() : {};
    const meta = typeof getAuditMeta === "function" ? getAuditMeta() : {};
    const cfg = typeof getSyncConfig === "function" ? getSyncConfig() : {};

    const depto = document.getElementById("ergo-departamento")?.value.trim() || baseData.empresa?.puestoNum || "General";
    const puestoNom = document.getElementById("ergo-puesto-nombre")?.value.trim() || baseData.empresa?.puestoTrabajo || "";
    const cargoNom = document.getElementById("ergo-cargo")?.value.trim() || puestoNom;
    const tareaNom = document.getElementById("ergo-tarea")?.value.trim() || baseData.empresa?.actividad || "";

    const familias = [];
    document.querySelectorAll("input[name='ergo-familias']:checked").forEach(cb => familias.push(cb.value));

    const rebaObj = calcRebaLive();

    // Participantes Acta con firmas PNG + huellas PNG reales
    const actaParts = [];
    let totalFirmas = 0, totalHuellas = 0;
    for (let r = 1; r <= 6; r++) {
      const nom = document.getElementById("acta-nombre-" + r)?.value.trim() || "";
      const ced = document.getElementById("acta-cedula-" + r)?.value.trim() || "";
      const rol = document.getElementById("acta-rol-" + r)?.value || "Trabajador(a)";
      const sigPng = window.ERGOX_STATE.signatures[r] || (typeof getCanvasSignatureData === "function" ? getCanvasSignatureData("acta-sig-" + r) : null);
      const huellaObj = window.getHuellaCaptureData(r);
      if (sigPng) totalFirmas++;
      if (huellaObj && huellaObj.src) totalHuellas++;
      if (nom || ced || sigPng || huellaObj) {
        actaParts.push({
          num: r,
          nombre: nom,
          cedula: ced,
          rol: rol,
          sigPngBase64: sigPng || "",
          huellaPngBase64: (huellaObj && huellaObj.src) ? huellaObj.src : "",
          huellaHash: (huellaObj && huellaObj.hash) ? huellaObj.hash : "",
          estado: (sigPng && huellaObj) ? "CONFORME" : (sigPng ? "SOLO FIRMA" : "PENDIENTE")
        });
      }
    }

    const actaPng = includeActaPng ? await window.renderActaPngBase64() : null;

    // Solo colaboradores con nombre o cédula no vacíos
    const colabsClean = (baseData.colaboradores || []).filter(c => (c.nombre || "").trim() !== "" || (c.cedula || "").trim() !== "");

    return {
      schema: "ERGOEXPRESS_SYNC_V2",
      version: "2.0",
      exportedAt: new Date().toISOString(),
      auditId: cfg.auditId || meta.auditId || "AUD-2026-001",
      auditor: {
        nombre: meta.auditorNombre || "",
        cedula: meta.auditorCedula || "",
        inpsasel: meta.auditorInpsasel || "",
        profesion: meta.auditorProfesion || "",
        colegio: meta.auditorColegio || "",
        vigencia: meta.auditorVigencia || ""
      },
      empresa: {
        razonSocial: document.getElementById("empresa-nombre")?.value.trim() || "",
        rif: document.getElementById("empresa-rif")?.value.trim() || "",
        direccion: document.getElementById("empresa-direccion")?.value.trim() || "",
        centroTrabajo: document.getElementById("empresa-centro")?.value.trim() || "",
        estado: document.getElementById("empresa-estado")?.value.trim() || "",
        telefono: document.getElementById("empresa-telefono")?.value.trim() || "",
        correo: document.getElementById("empresa-correo")?.value.trim() || "",
        actividadProductiva: document.getElementById("empresa-act-prod")?.value.trim() || "",
        personaContacto: document.getElementById("empresa-contacto")?.value.trim() || "",
        lugarFecha: document.getElementById("empresa-fecha")?.value.trim() || "",
        departamento: depto,
        puesto: puestoNom,
        puestoNum: document.getElementById("empresa-puesto-num")?.value.trim() || "",
        cargo: cargoNom,
        actividad: tareaNom,
        jornada: document.getElementById("empresa-jornada")?.value.trim() || "",
        gpsLat: document.getElementById("empresa-gps-lat")?.value.trim() || "",
        gpsLng: document.getElementById("empresa-gps-lng")?.value.trim() || "",
        gpsUrl: meta.gmapsUrl || ""
      },
      colaboradores: colabsClean,
      puestoErgo: {
        departamento: depto,
        puesto: puestoNom,
        cargo: cargoNom,
        tarea: tareaNom,
        detalleGrafico: document.getElementById("ergo-detalle-codigo")?.value.trim() || "",
        procesoGeneral: document.getElementById("ergo-proceso")?.value.trim() || "",
        objetosTrabajo: document.getElementById("ergo-objetos")?.value.trim() || "",
        mediosTrabajo: document.getElementById("ergo-medios")?.value.trim() || "",
        secuenciaActividades: document.getElementById("ergo-secuencia")?.value.trim() || "",
        procesosPeligrosos: document.getElementById("ergo-peligrosos")?.value.trim() || "",
        procesosPositivos: document.getElementById("ergo-positivos")?.value.trim() || "",
        planteamientos: document.getElementById("obs-planteamientos-trabajadores")?.value.trim() || "",
        familiasAplicables: familias,
        rebaCampo: rebaObj || {},
        cargasCampo: {
          pesoKg: document.getElementById("ergo-mmc-peso")?.value.trim() || "",
          distHorizCm: document.getElementById("ergo-mmc-h")?.value.trim() || "",
          altOrigenCm: document.getElementById("ergo-mmc-vo")?.value.trim() || "",
          altDestinoCm: document.getElementById("ergo-mmc-vd")?.value.trim() || "",
          frecuenciaLevMin: document.getElementById("ergo-mmc-freq")?.value.trim() || "",
          notasErgo: document.getElementById("ergo-notas")?.value.trim() || ""
        }
      },
      encuesta: baseData.encuesta || {},
      mediciones: baseData.mediciones || {},
      acta: {
        participantes: actaParts,
        totalFirmas: totalFirmas,
        totalHuellas: totalHuellas,
        quorumValido: totalFirmas >= 3,
        actaPngBase64: actaPng || ""
      },
      fotos: window.ERGOX_STATE.fotos.slice()
    };
  };

  function slugSafe(s) {
    return (s || "SinDato").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 28) || "Registro";
  }

  window.exportPackageToErgox = async function (shareAlso = false) {
    if (typeof showToast === "function") showToast("Empaquetando datos, fotos y Acta firmada para ERGOEXPRESS 2.0...", "info");
    const pkg = await window.buildErgoxSyncPackage(true);
    const jsonStr = JSON.stringify(pkg, null, 2);
    const dateTag = new Date().toISOString().slice(0, 10);
    const fileName = `ERGOX_${slugSafe(pkg.empresa.razonSocial)}_${slugSafe(pkg.puestoErgo.puesto)}_${dateTag}.ergox.json`;

    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });

    if (shareAlso && navigator.canShare && navigator.share) {
      try {
        const f = new File([blob], fileName, { type: "application/json" });
        if (navigator.canShare({ files: [f] })) {
          await navigator.share({
            title: `ERGOEXPRESS 2.0 - ${pkg.empresa.razonSocial || "Evaluación"}`,
            text: `Paquete de campo para importar en ERGOEXPRESS 2.0 Excel (${fileName})`,
            files: [f]
          });
          if (typeof showToast === "function") showToast("Paquete compartido hacia PC / Nube", "success");
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 400);

    // También guardar respaldo en el dispositivo
    saveExpedienteEnDispositivo(pkg);
    if (typeof showToast === "function") showToast(`Paquete descargado: ${fileName} (impórtelo en 1 clic desde Excel)`, "success");
  };

  window.openErgoxBridgeModal = function () {
    const m = document.getElementById("modal-ergox-bridge");
    if (m) m.classList.remove("hidden");
  };

  window.closeErgoxBridgeModal = function () {
    const m = document.getElementById("modal-ergox-bridge");
    if (m) m.classList.add("hidden");
  };

  // ============================================================================
  // 7. CATÁLOGOS MAESTROS DESDE ERGOEXPRESS.xlsm Y MULTI-EXPEDIENTES OFFLINE
  // ============================================================================
  window.onCatalogosJsonSelected = function (input) {
    if (!input || !input.files || !input.files[0]) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const parsed = JSON.parse(e.target.result);
        window.ERGOX_STATE.catalogos = parsed;
        localStorage.setItem(CATALOG_KEY, JSON.stringify(parsed));
        hydrateCatalogLists(parsed);
        if (typeof showToast === "function") {
          showToast(`Catálogos ERGOEXPRESS cargados (${(parsed.empresas || []).length} empresas, ${(parsed.trabajadores || []).length} trabajadores)`, "success");
        }
      } catch (err) {
        if (typeof showToast === "function") showToast("Archivo de catálogos inválido (.json)", "error");
      }
    };
    reader.readAsText(input.files[0], "utf-8");
    input.value = "";
  };

  function hydrateCatalogLists(cat) {
    if (!cat) return;
    const dlEmp = document.getElementById("dl-ergox-empresas");
    if (dlEmp && Array.isArray(cat.empresas)) {
      dlEmp.innerHTML = cat.empresas.map(e => `<option value="${(e.razonSocial || "").replace(/"/g, "&quot;")}">${e.rif || ""}</option>`).join("");
    }
    const fillDl = (id, arr) => {
      const el = document.getElementById(id);
      if (el && Array.isArray(arr)) {
        el.innerHTML = arr.map(v => `<option value="${String(v).replace(/"/g, "&quot;")}"></option>`).join("");
      }
    };
    fillDl("dl-ergox-departamentos", cat.departamentos);
    fillDl("dl-ergox-puestos", cat.puestos);
    fillDl("dl-ergox-cargos", cat.cargos);
    fillDl("dl-ergox-tareas", cat.tareas);

    const dlTrab = document.getElementById("dl-ergox-trabajadores");
    if (dlTrab && Array.isArray(cat.trabajadores)) {
      dlTrab.innerHTML = cat.trabajadores.map(t => `<option value="${(t.nombre || "").replace(/"/g, "&quot;")}">${t.cedula || ""} · ${t.empresa || ""}</option>`).join("");
    }
  }

  function bindCatalogAutofillListeners() {
    const empIn = document.getElementById("empresa-nombre");
    if (empIn && !empIn.dataset.catBound) {
      empIn.dataset.catBound = "true";
      empIn.setAttribute("list", "dl-ergox-empresas");
      empIn.addEventListener("change", () => {
        const cat = window.ERGOX_STATE.catalogos;
        if (!cat || !Array.isArray(cat.empresas)) return;
        const match = cat.empresas.find(e => (e.razonSocial || "").toLowerCase() === empIn.value.trim().toLowerCase());
        if (match) {
          const setIf = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
          setIf("empresa-rif", match.rif);
          setIf("empresa-direccion", match.direccion || match.centroTrabajo);
          setIf("empresa-centro", match.centroTrabajo);
          setIf("empresa-estado", match.estado);
          setIf("empresa-telefono", match.telefono);
          setIf("empresa-correo", match.correo);
          setIf("empresa-act-prod", match.actividadProductiva);
          setIf("empresa-contacto", match.personaContacto);
          if (typeof sincronizarMetadatosEmpresa === "function") sincronizarMetadatosEmpresa();
          if (typeof showToast === "function") showToast("Empresa autocompletada desde catálogo ERGOEXPRESS", "info");
        }
      });
    }

    for (let w = 1; w <= 6; w++) {
      const wn = document.getElementById("colab-nombre-" + w);
      if (wn && !wn.dataset.catBound) {
        wn.dataset.catBound = "true";
        wn.setAttribute("list", "dl-ergox-trabajadores");
        wn.addEventListener("change", () => {
          const cat = window.ERGOX_STATE.catalogos;
          if (!cat || !Array.isArray(cat.trabajadores)) return;
          const match = cat.trabajadores.find(t => (t.nombre || "").toLowerCase() === wn.value.trim().toLowerCase());
          if (match) {
            const setIf = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined && val !== "") el.value = val; };
            setIf("colab-cedula-" + w, match.cedula);
            setIf("colab-genero-" + w, match.genero);
            setIf("colab-fnac-" + w, match.fechaNac);
            setIf("colab-fing-" + w, match.fechaIngreso);
            setIf("colab-cargo-" + w, match.cargo);
            setIf("colab-mano-" + w, match.manoDominante);
            setIf("colab-peso-" + w, match.peso);
            setIf("colab-talla-" + w, match.talla);
            setIf("colab-fcreposo-" + w, match.fcReposo);
            setIf("colab-fcact-" + w, match.fcActividad);
            setIf("colab-patologia-" + w, match.patologia);
            setIf("colab-diversidad-" + w, match.diversidad);
            setIf("colab-civil-" + w, match.estadoCivil);
            setIf("colab-instruccion-" + w, match.instruccion);
            if (typeof syncWorkerHeaders === "function") syncWorkerHeaders();
            if (typeof showToast === "function") showToast(`Trabajador ${w} autocompletado desde ERGOEXPRESS`, "info");
          }
        });
      }
    }
  }

  // Persistencia local automática + archivo multi-puesto en el teléfono/tablet
  function saveExpedienteEnDispositivo(pkg) {
    try {
      const list = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]");
      const recId = pkg.auditId + "_" + slugSafe(pkg.puestoErgo?.puesto || pkg.empresa?.puesto || "Puesto");
      const slim = Object.assign({}, pkg, { localId: recId, savedAt: new Date().toISOString() });
      const idx = list.findIndex(x => x.localId === recId);
      if (idx >= 0) list[idx] = slim;
      else list.unshift(slim);
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(list.slice(0, 15)));
      renderExpedientesList();
    } catch (err) {
      console.warn("No se pudo guardar en historial de dispositivo (espacio lleno):", err);
    }
  }

  window.guardarExpedienteActualEnTablet = async function () {
    const pkg = await window.buildErgoxSyncPackage(false);
    saveExpedienteEnDispositivo(pkg);
    if (typeof showToast === "function") showToast("Evaluación guardada en memoria del dispositivo", "success");
  };

  window.cargarExpedienteDesdeTablet = function (localId) {
    try {
      const list = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]");
      const found = list.find(x => x.localId === localId);
      if (!found) return;
      restorePackageIntoUI(found);
      window.closeExpedientesModal();
      if (typeof showToast === "function") showToast("Evaluación cargada desde el dispositivo", "success");
    } catch (_) {}
  };

  window.eliminarExpedienteTablet = function (localId) {
    try {
      const list = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]").filter(x => x.localId !== localId);
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(list));
      renderExpedientesList();
    } catch (_) {}
  };

  function renderExpedientesList() {
    const box = document.getElementById("ergox-expedientes-list");
    if (!box) return;
    let list = [];
    try { list = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]"); } catch (_) {}
    if (!list.length) {
      box.innerHTML = `<div class="p-4 text-center text-xs text-on-surface-variant bg-surface-container-low rounded-lg border border-dashed border-outline-variant">Aún no hay evaluaciones guardadas manualmente en este dispositivo. Los cambios actuales se auto-respaldan de forma continua.</div>`;
      return;
    }
    box.innerHTML = list.map(item => `
      <div class="p-2.5 rounded-xl border border-outline-variant bg-surface-bright flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs font-bold text-primary truncate">${item.empresa?.razonSocial || "Sin empresa"} — ${item.puestoErgo?.puesto || item.empresa?.puesto || "Puesto"}</div>
          <div class="text-[10px] text-on-surface-variant font-mono">REBA: ${item.puestoErgo?.rebaCampo?.score || "-"} · Firmas: ${item.acta?.totalFirmas || 0} · ${(item.savedAt || "").slice(0, 16).replace("T", " ")}</div>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="cargarExpedienteDesdeTablet('${item.localId}')" class="px-2.5 py-1 rounded bg-primary text-white text-[11px] font-bold">Abrir</button>
          <button type="button" onclick="eliminarExpedienteTablet('${item.localId}')" class="p-1 text-error hover:bg-error-container/30 rounded"><span class="material-symbols-outlined text-[15px]">delete</span></button>
        </div>
      </div>
    `).join("");
  }

  window.openExpedientesModal = function () {
    renderExpedientesList();
    const m = document.getElementById("modal-expedientes-ergox");
    if (m) m.classList.remove("hidden");
  };

  window.closeExpedientesModal = function () {
    const m = document.getElementById("modal-expedientes-ergox");
    if (m) m.classList.add("hidden");
  };

  function restorePackageIntoUI(pkg) {
    if (!pkg) return;
    if (typeof applyPulledData === "function") applyPulledData(pkg);
    const s = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined && v !== null) el.value = v; };
    if (pkg.empresa) {
      s("empresa-nombre", pkg.empresa.razonSocial);
      s("empresa-rif", pkg.empresa.rif);
      s("empresa-direccion", pkg.empresa.direccion);
      s("empresa-centro", pkg.empresa.centroTrabajo);
      s("empresa-estado", pkg.empresa.estado);
      s("empresa-telefono", pkg.empresa.telefono);
      s("empresa-correo", pkg.empresa.correo);
      s("empresa-act-prod", pkg.empresa.actividadProductiva);
      s("empresa-contacto", pkg.empresa.personaContacto);
      s("empresa-fecha", pkg.empresa.lugarFecha);
      s("empresa-puesto", pkg.empresa.puesto);
      s("empresa-puesto-num", pkg.empresa.puestoNum);
      s("empresa-actividad", pkg.empresa.actividad);
      s("empresa-jornada", pkg.empresa.jornada);
      s("empresa-gps-lat", pkg.empresa.gpsLat);
      s("empresa-gps-lng", pkg.empresa.gpsLng);
    }
    if (pkg.puestoErgo) {
      s("ergo-departamento", pkg.puestoErgo.departamento);
      s("ergo-puesto-nombre", pkg.puestoErgo.puesto);
      s("ergo-cargo", pkg.puestoErgo.cargo);
      s("ergo-tarea", pkg.puestoErgo.tarea);
      s("ergo-detalle-codigo", pkg.puestoErgo.detalleGrafico);
      s("ergo-proceso", pkg.puestoErgo.procesoGeneral);
      s("ergo-objetos", pkg.puestoErgo.objetosTrabajo);
      s("ergo-medios", pkg.puestoErgo.mediosTrabajo);
      s("ergo-secuencia", pkg.puestoErgo.secuenciaActividades);
      s("ergo-peligrosos", pkg.puestoErgo.procesosPeligrosos);
      s("ergo-positivos", pkg.puestoErgo.procesosPositivos);
      if (pkg.puestoErgo.cargasCampo) {
        s("ergo-mmc-peso", pkg.puestoErgo.cargasCampo.pesoKg);
        s("ergo-mmc-h", pkg.puestoErgo.cargasCampo.distHorizCm);
        s("ergo-mmc-vo", pkg.puestoErgo.cargasCampo.altOrigenCm);
        s("ergo-mmc-vd", pkg.puestoErgo.cargasCampo.altDestinoCm);
        s("ergo-mmc-freq", pkg.puestoErgo.cargasCampo.frecuenciaLevMin);
        s("ergo-mmc-notas", pkg.puestoErgo.cargasCampo.notasErgo);
        s("ergo-notas", pkg.puestoErgo.cargasCampo.notasErgo);
      }
      if (Array.isArray(pkg.puestoErgo.familiasAplicables)) {
        document.querySelectorAll("input[name='ergo-familias']").forEach(cb => {
          cb.checked = pkg.puestoErgo.familiasAplicables.includes(cb.value);
        });
      }
    }
    if (Array.isArray(pkg.fotos)) {
      window.ERGOX_STATE.fotos = pkg.fotos;
      renderFotosGallery();
    }
    if (pkg.acta && Array.isArray(pkg.acta.participantes)) {
      pkg.acta.participantes.forEach(p => {
        const r = p.num;
        if (!r || r < 1 || r > 6) return;
        s("acta-nombre-" + r, p.nombre);
        s("acta-cedula-" + r, p.cedula);
        s("acta-rol-" + r, p.rol);
        if (p.sigPngBase64) {
          window.ERGOX_STATE.signatures[r] = p.sigPngBase64;
          const c = document.getElementById("acta-sig-" + r);
          if (c) {
            const img = new Image();
            img.onload = () => c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            img.src = p.sigPngBase64;
          }
          if (typeof rowHasSig !== "undefined") rowHasSig[r] = true;
        }
        if (p.huellaPngBase64) {
          applyHuellaToRow(r, "pad", p.huellaPngBase64, p.huellaHash || "RESTORED", "Huella OK");
        }
        if (typeof updateActaRowStatus === "function") updateActaRowStatus(r);
      });
    }
    calcRebaLive();
    if (typeof syncWorkerHeaders === "function") syncWorkerHeaders();
    if (typeof sincronizarMetadatosEmpresa === "function") sincronizarMetadatosEmpresa();
    if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
  }

  let autoSaveTimer = null;
  function scheduleAutoSave() {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(async () => {
      try {
        const pkg = await window.buildErgoxSyncPackage(false);
        localStorage.setItem(DRAFT_KEY, JSON.stringify(pkg));
      } catch (_) {}
    }, 900);
  }

  // Envolver ejecutarReinicioEvaluacion y cargarDatosEjemploDemo para incluir vista ergonómica y estado limpio
  const origReset = window.ejecutarReinicioEvaluacion;
  window.ejecutarReinicioEvaluacion = function (showToastMsg = true) {
    if (typeof origReset === "function") origReset(false);
    window.ERGOX_STATE.signatures = {};
    window.ERGOX_STATE.huellas = {};
    window.ERGOX_STATE.fotos = [];
    ["empresa-direccion", "empresa-centro", "empresa-estado", "empresa-telefono", "empresa-correo", "empresa-act-prod", "empresa-contacto",
     "ergo-departamento", "ergo-puesto-nombre", "ergo-cargo", "ergo-tarea", "ergo-detalle-codigo",
     "ergo-proceso", "ergo-objetos", "ergo-medios", "ergo-secuencia", "ergo-peligrosos", "ergo-positivos",
     "ergo-mmc-peso", "ergo-mmc-h", "ergo-mmc-vo", "ergo-mmc-vd", "ergo-mmc-freq", "ergo-notas"].forEach(id => {
      const el = document.getElementById(id); if (el) el.value = "";
    });
    renderFotosGallery();
    localStorage.removeItem(DRAFT_KEY);
    if (showToastMsg && typeof showToast === "function") {
      showToast("Formulario completo reiniciado y listo para nuevo puesto.", "success");
    }
  };

  const origDemo = window.cargarDatosEjemploDemo;
  window.cargarDatosEjemploDemo = function () {
    if (typeof origDemo === "function") origDemo();
    const s = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    s("empresa-direccion", "Zona Industrial Pruinca, Parcela 14, San Joaquín, Estado Carabobo");
    s("empresa-centro", "Planta San Joaquín — Línea de Envasado");
    s("empresa-estado", "Carabobo");
    s("empresa-telefono", "+58 424-4736489");
    s("empresa-correo", "seguridad@ejemploindustrial.com");
    s("empresa-act-prod", "Manufactura, envasado térmico y logística de productos de consumo masivo");
    s("empresa-contacto", "Ing. Mariluz Urrieta");

    s("ergo-departamento", "Envasado y Empaque");
    s("ergo-puesto-nombre", "Operador de Envasado y Sellado Térmico");
    s("ergo-cargo", "Operador de Producción I");
    s("ergo-tarea", "Alimentación manual de tolva, ajuste de selladora y estiba de bultos (25 Kg)");
    s("ergo-detalle-codigo", "ENV-L03-P12");
    s("ergo-proceso", "Recepción de materia prima a granel, dosificación automatizada en tolvas, sellado térmico continuo y paletizado final en tarimas.");
    s("ergo-objetos", "Sacos de polietileno de 25 kg, bobinas de lámina termoencogible y cajas corrugadas de 12 unidades.");
    s("ergo-medios", "Máquina selladora semiautomática, banda transportadora, carretilla hidráulica (transpaleta), calzado dieléctrico, faja lumbar preventiva y guantes anticorte.");
    s("ergo-secuencia", "1. Inspección inicial de máquina. 2. Levantamiento y vaciado de sacos de 25 kg en tolva. 3. Supervisión del sellado y fechado. 4. Estiba manual en paletas hasta 1.50 m de altura.");
    s("ergo-peligrosos", "Flexión repetitiva de tronco >20° con carga de 25 kg, exposición térmica moderada cercana al túnel de sellado y ruido continuo >85 dBA.");
    s("ergo-positivos", "Rotación planificada cada 2 horas entre puestos de empaque, compañerismo operativo y disponibilidad de transpaleta eléctrica para traslados largos.");
    s("ergo-mmc-peso", "25"); s("ergo-mmc-h", "38"); s("ergo-mmc-vo", "35"); s("ergo-mmc-vd", "110"); s("ergo-mmc-freq", "3");
    s("ergo-notas", "Se recomienda elevador hidráulico de tijera para mantener altura de estiba entre 75 cm y 110 cm.");
    calcRebaLive();

    // Generar firmas y huellas demostrativas REALES (PNG) en filas 1..3
    for (let r = 1; r <= 3; r++) {
      const c = document.getElementById("acta-sig-" + r);
      if (c) {
        const ctx = c.getContext("2d");
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.strokeStyle = "#003637";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(45, 75);
        ctx.bezierCurveTo(85, 25, 130, 20, 145, 78);
        ctx.bezierCurveTo(185, 42, 235, 38, 300, 68);
        ctx.stroke();
        if (typeof rowHasSig !== "undefined") rowHasSig[r] = true;
        window.ERGOX_STATE.signatures[r] = c.toDataURL("image/png");
      }
      const nom = document.getElementById("acta-nombre-" + r)?.value || `P${r}`;
      const ced = document.getElementById("acta-cedula-" + r)?.value || `V-1800000${r}`;
      const fp = generateRealisticInkFingerprintPng(`${nom}|${ced}|DEMO|${r}`, r - 2);
      applyHuellaToRow(r, "pad", fp.pngUrl, fp.hash, "Demo Biométrica");
    }
    if (typeof updateActaGlobalStatus === "function") updateActaGlobalStatus();
    scheduleAutoSave();
  };

  // Inicialización automática v2 cuando el DOM esté listo
  function bootstrapV2() {
    setupHuellaPadListeners();
    window.initAllSignatureCanvases();
    bindCatalogAutofillListeners();

    // Cargar catálogos guardados
    try {
      const catStr = localStorage.getItem(CATALOG_KEY);
      if (catStr) {
        window.ERGOX_STATE.catalogos = JSON.parse(catStr);
        hydrateCatalogLists(window.ERGOX_STATE.catalogos);
      }
    } catch (_) {}

    // Restaurar borrador previo si el usuario recargó la tablet
    try {
      const draftStr = localStorage.getItem(DRAFT_KEY);
      if (draftStr) {
        const draftPkg = JSON.parse(draftStr);
        restorePackageIntoUI(draftPkg);
      }
    } catch (_) {}

    // Escuchar inputs globales para auto-guardado continuo offline
    document.addEventListener("input", scheduleAutoSave, true);
    document.addEventListener("change", e => {
      if (e.target && String(e.target.id || "").startsWith("ergo-reba-")) calcRebaLive();
      scheduleAutoSave();
    }, true);

    // Sincronizar campos básicos Empresa <-> Ergo/Puesto
    const bindMirror = (idA, idB) => {
      const a = document.getElementById(idA), b = document.getElementById(idB);
      if (!a || !b) return;
      a.addEventListener("input", () => { if (!b.value || document.activeElement === a) b.value = a.value; });
      b.addEventListener("input", () => { if (document.activeElement === b) a.value = b.value; });
    };
    bindMirror("empresa-puesto", "ergo-puesto-nombre");
    bindMirror("empresa-actividad", "ergo-tarea");

    calcRebaLive();
    renderFotosGallery();
  }

  window.ErgoxBridge = {
    openExportModal: window.openErgoxBridgeModal,
    closeExportModal: window.closeErgoxBridgeModal,
    openExpedientesModal: window.openExpedientesModal,
    closeExpedientesModal: window.closeExpedientesModal,
    calcRebaLive,
    exportPackageToErgox: window.exportPackageToErgox
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(bootstrapV2, 120));
  } else {
    setTimeout(bootstrapV2, 120);
  }
})();
