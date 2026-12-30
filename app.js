// Configurá acá tu número real de WhatsApp (código país + área + número, sin + ni espacios)
// Ejemplo CABA: "5491112345678"
const CLINO_WHATSAPP_NUMBER = "5491100000000";
const CLINO_CONTACT_EMAIL = "hola@clino.com.ar";

function formatARS(value) {
  const rounded = Math.round(value);
  return "ARS " + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function isRealWhatsAppConfigured() {
  return CLINO_WHATSAPP_NUMBER && CLINO_WHATSAPP_NUMBER !== "5491100000000";
}

function buildWhatsAppUrl(text) {
  return "https://wa.me/" + CLINO_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

// 1. Menú móvil
function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  btn.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  const links = menu.querySelectorAll("a");
  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      menu.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  }
}

// 2. Demo Interactiva del Portal de Pacientes
function initDemoTabsAndRules() {
  const tabMap = [
    { btn: document.getElementById("tabBtnTurno"), pane: document.getElementById("paneTurno") },
    { btn: document.getElementById("tabBtnReceta"), pane: document.getElementById("paneReceta") },
    { btn: document.getElementById("tabBtnEstudio"), pane: document.getElementById("paneEstudio") }
  ];

  for (let i = 0; i < tabMap.length; i++) {
    const item = tabMap[i];
    if (!item.btn || !item.pane) continue;
    item.btn.addEventListener("click", function () {
      for (let j = 0; j < tabMap.length; j++) {
        const active = j === i;
        tabMap[j].btn.classList.toggle("is-active", active);
        tabMap[j].btn.setAttribute("aria-selected", active ? "true" : "false");
        tabMap[j].pane.classList.toggle("is-active", active);
      }
    });
  }

  const profSelect = document.getElementById("demoProfessional");
  const covSelect = document.getElementById("demoCoverage");
  const ruleOut = document.getElementById("demoRuleResult");

  function renderRuleResult() {
    if (!profSelect || !covSelect || !ruleOut) return;
    const prof = profSelect.value;
    const cov = covSelect.value;

    if (cov === "galeno_primera") {
      ruleOut.className = "rule-result is-blocked";
      ruleOut.innerHTML =
        '<div class="rule-status">Admisión bloqueada por regla de cobertura</div>' +
        '<p class="rule-copy">Este equipo no recibe pacientes por <strong>primera vez</strong> por Galeno. El sistema evita el turno mal sacado antes de que llegue a recepción y ofrece modalidad Particular.</p>';
      return;
    }

    if (cov === "pasteur" && prof === "gineco") {
      ruleOut.className = "rule-result is-blocked";
      ruleOut.innerHTML =
        '<div class="rule-status">Cobertura válida solo en otra especialidad</div>' +
        '<p class="rule-copy">Obra Social Luis Pasteur aplica únicamente con <strong>Clínica Médica</strong> en este centro. Podés cambiar de especialidad o continuar como Particular.</p>';
      return;
    }

    ruleOut.className = "rule-result is-allowed";

    if (cov === "particular") {
      ruleOut.innerHTML =
        '<div class="rule-status">Disponible · Consulta Particular</div>' +
        '<p class="rule-copy">Incluye seña previa opcional por <strong>Mercado Pago directo a tu cuenta</strong> (0% comisión de Clino) para frenar ausentismo.</p>' +
        '<div class="slot-row">' +
          '<button type="button" class="slot-btn" data-slot="Mar 14:40 hs">Mar 14:40</button>' +
          '<button type="button" class="slot-btn" data-slot="Mié 15:20 hs">Mié 15:20</button>' +
          '<button type="button" class="slot-btn" data-slot="Mié 17:00 hs">Mié 17:00</button>' +
        '</div>' +
        '<div id="demoSlotFeedback"></div>';
    } else {
      const ruleDetail = prof === "clinica"
        ? "Regla activa: agenda liberada los días 1 y 15 de cada mes a las 11 hs para evitar listas de espera de 3 meses."
        : "Plan habilitado sin copago adicional. Preguntas previas de PAP / Colpo resueltas al confirmar.";
      ruleOut.innerHTML =
        '<div class="rule-status">Cobertura verificada automáticamente</div>' +
        '<p class="rule-copy">' + ruleDetail + '</p>' +
        '<div class="slot-row">' +
          '<button type="button" class="slot-btn" data-slot="Mar 14:20 hs">Mar 14:20</button>' +
          '<button type="button" class="slot-btn" data-slot="Mar 16:40 hs">Mar 16:40</button>' +
          '<button type="button" class="slot-btn" data-slot="Mié 15:00 hs">Mié 15:00</button>' +
        '</div>' +
        '<div id="demoSlotFeedback"></div>';
    }

    const slotBtns = ruleOut.querySelectorAll(".slot-btn");
    const feedback = ruleOut.querySelector("#demoSlotFeedback");
    for (let k = 0; k < slotBtns.length; k++) {
      slotBtns[k].addEventListener("click", function (ev) {
        const chosen = ev.currentTarget;
        for (let m = 0; m < slotBtns.length; m++) {
          slotBtns[m].classList.remove("is-selected");
        }
        chosen.classList.add("is-selected");
        if (feedback) {
          feedback.className = "slot-confirmation";
          feedback.innerHTML =
            "<strong>Pre-reserva simulada (" + chosen.getAttribute("data-slot") + "):</strong> se enviaría confirmación por email y recordatorio interactivo por WhatsApp 24 hs antes.";
        }
      });
    }
  }

  if (profSelect && covSelect) {
    profSelect.addEventListener("change", renderRuleResult);
    covSelect.addEventListener("change", renderRuleResult);
    renderRuleResult();
  }

  const btnSimReceta = document.getElementById("btnSimReceta");
  const recetaChip = document.getElementById("recetaStatusChip");
  if (btnSimReceta && recetaChip) {
    let signed = false;
    btnSimReceta.addEventListener("click", function () {
      signed = !signed;
      if (signed) {
        recetaChip.textContent = "Emitida y enviada al paciente";
        recetaChip.classList.remove("is-pending");
        btnSimReceta.textContent = "Reiniciar";
      } else {
        recetaChip.textContent = "Pendiente de firma";
        recetaChip.classList.add("is-pending");
        btnSimReceta.textContent = "Simular firma";
      }
    });
  }
}

// 3. Calculadora Interactiva de ROI
function initROICalculator() {
  const elDocs = document.getElementById("calcDocs");
  const elAppts = document.getElementById("calcAppts");
  const elFee = document.getElementById("calcFee");
  const elNoShow = document.getElementById("calcNoShow");
  const elWa = document.getElementById("calcWa");

  const valDocs = document.getElementById("calcDocsVal");
  const valAppts = document.getElementById("calcApptsVal");
  const valFee = document.getElementById("calcFeeVal");
  const valNoShow = document.getElementById("calcNoShowVal");
  const valWa = document.getElementById("calcWaVal");

  const outRecAppts = document.getElementById("resRecoveredAppts");
  const outLostAppts = document.getElementById("resLostAppts");
  const outRecArs = document.getElementById("resRecoveredArs");
  const outSavedHours = document.getElementById("resSavedHours");
  const outPlan = document.getElementById("resRecommendedPlan");
  const outPayback = document.getElementById("resPayback");
  const outVsDrapp = document.getElementById("resVsDrapp");

  if (!elDocs || !elAppts || !elFee || !elNoShow || !elWa) return;

  function updateROI() {
    const docs = parseInt(elDocs.value, 10);
    const apptsPerDoc = parseInt(elAppts.value, 10);
    const fee = parseInt(elFee.value, 10);
    const noShowPct = parseInt(elNoShow.value, 10);
    const waWeek = parseInt(elWa.value, 10);

    if (valDocs) valDocs.textContent = docs + (docs === 1 ? " profesional" : " profesionales");
    if (valAppts) valAppts.textContent = apptsPerDoc + " turnos/mes";
    if (valFee) valFee.textContent = formatARS(fee);
    if (valNoShow) valNoShow.textContent = noShowPct + "%";
    if (valWa) valWa.textContent = waWeek + " chats/sem";

    const totalAppts = docs * apptsPerDoc;
    const lostAppts = Math.round(totalAppts * (noShowPct / 100));
    const recoveredAppts = Math.max(1, Math.round(lostAppts * 0.34));
    const recoveredMoney = recoveredAppts * fee;
    const savedHours = Math.max(4, Math.round((waWeek * 4.3 * 0.7 * 2.2) / 60));

    let planTitle = "Consultorio (" + formatARS(14950) + "/mes)";
    let founderPrice = 14950;
    if (docs >= 3) {
      planTitle = "Policonsultorio (" + formatARS(64500) + "/mes)";
      founderPrice = 64500;
    }

    const payback = (recoveredMoney / founderPrice).toFixed(1).replace(".", ",");
    const drappProCost = Math.round(docs * 39999 * 1.21 * (docs >= 3 ? 0.85 : 1));

    if (outRecAppts) outRecAppts.textContent = "+" + recoveredAppts + " turnos";
    if (outLostAppts) outLostAppts.textContent = "De " + lostAppts + " ausencias mensuales estimadas";
    if (outRecArs) outRecArs.textContent = formatARS(recoveredMoney);
    if (outSavedHours) outSavedHours.textContent = savedHours + " hs/mes";
    if (outPlan) outPlan.textContent = planTitle;
    if (outPayback) outPayback.textContent = "Se paga " + payback + "x solo (con tarifa Fundador)";
    if (outVsDrapp) {
      outVsDrapp.textContent =
        "En DrApp Pro pagarías aprox. " + formatARS(drappProCost) + "/mes (IVA incl.) + WhatsApp automático aparte, y Crontu cobra cargo de gestión a tus pacientes.";
    }
  }

  [elDocs, elAppts, elFee, elNoShow, elWa].forEach(function (input) {
    input.addEventListener("input", updateROI);
  });
  updateROI();
}

// 4. Formulario Programa Fundadores (100% Serverless: WhatsApp + Copiar + Email)
function initFounderForm() {
  const form = document.getElementById("founderForm");
  const errBox = document.getElementById("founderFormError");
  const okBox = document.getElementById("founderFormSuccess");
  const previewEl = document.getElementById("founderPreviewText");
  const copyBtn = document.getElementById("btnCopyWaMessage");
  const emailBtn = document.getElementById("btnEmailFallback");
  const footerWa = document.getElementById("footerWaLink");

  if (footerWa && isRealWhatsAppConfigured()) {
    footerWa.setAttribute("href", buildWhatsAppUrl("Hola! Vi la web de Clino y quiero consultar por el programa Consultorios Fundadores."));
    footerWa.setAttribute("target", "_blank");
    footerWa.setAttribute("rel", "noopener noreferrer");
  }

  if (!form) return;

  let lastGeneratedMessage = "";

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    const nombre = (document.getElementById("fNombre").value || "").trim();
    const centro = (document.getElementById("fCentro").value || "").trim();
    const barrio = (document.getElementById("fBarrio").value || "").trim();
    const profs = document.getElementById("fProfesionales").value;
    const esp = (document.getElementById("fEspecialidad").value || "").trim();
    const actual = document.getElementById("fSistemaActual").value;

    if (!nombre || !centro || !barrio || !esp) {
      if (errBox) {
        errBox.textContent = "Completá tu nombre, el nombre del consultorio, barrio y especialidad para armar tu solicitud.";
        errBox.classList.add("is-visible");
      }
      return;
    }

    if (errBox) errBox.classList.remove("is-visible");

    lastGeneratedMessage =
      "Hola equipo de Clino! Quiero postularme al Programa Consultorios Fundadores (60 días bonificados + 50% OFF congelado).\n" +
      "- Responsable: " + nombre + "\n" +
      "- Consultorio/Centro: " + centro + "\n" +
      "- Ubicación: " + barrio + "\n" +
      "- Tamaño: " + profs + "\n" +
      "- Especialidad: " + esp + "\n" +
      "- Sistema actual: " + actual;

    if (previewEl) previewEl.textContent = lastGeneratedMessage;
    if (okBox) okBox.classList.add("is-visible");

    if (emailBtn) {
      emailBtn.setAttribute(
        "href",
        "mailto:" + CLINO_CONTACT_EMAIL +
          "?subject=" + encodeURIComponent("Solicitud Consultorio Fundador — " + centro) +
          "&body=" + encodeURIComponent(lastGeneratedMessage)
      );
    }

    if (isRealWhatsAppConfigured()) {
      window.open(buildWhatsAppUrl(lastGeneratedMessage), "_blank", "noopener,noreferrer");
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!lastGeneratedMessage) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastGeneratedMessage).then(function () {
          copyBtn.textContent = "¡Mensaje copiado!";
          setTimeout(function () {
            copyBtn.textContent = "Copiar mensaje para WhatsApp";
          }, 2500);
        });
      }
    });
  }
}

// 5. Acordeón de Preguntas Frecuentes
function initFAQ() {
  const triggers = document.querySelectorAll(".faq-trigger");
  for (let i = 0; i < triggers.length; i++) {
    triggers[i].addEventListener("click", function (ev) {
      const btn = ev.currentTarget;
      const item = btn.closest(".faq-item");
      if (!item) return;
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      const icon = btn.querySelector(".faq-icon");
      if (icon) icon.textContent = willOpen ? "−" : "+";
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initDemoTabsAndRules();
  initROICalculator();
  initFounderForm();
  initFAQ();
});
