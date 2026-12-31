(function () {
  var LEADS_API = window.CLINO_LEADS_API || "https://clino-app-khaki.vercel.app/api/leads";

  function formatARS(val) {
    return "ARS " + Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function getActiveReferral() {
    try {
      var params = new URLSearchParams(window.location.search);
      var raw = (params.get("ref") || "").trim().toLowerCase();
      if (/^[a-z0-9][a-z0-9-]{1,39}$/.test(raw)) {
        sessionStorage.setItem("clino_ref", raw);
        return raw;
      }
      var stored = (sessionStorage.getItem("clino_ref") || "").trim().toLowerCase();
      if (/^[a-z0-9][a-z0-9-]{1,39}$/.test(stored)) {
        return stored;
      }
    } catch (_e) {}
    return "";
  }

  function decorateAltaLinks(ref) {
    if (!ref) return;
    document.querySelectorAll('a[href*="clino-app-khaki.vercel.app/alta"]').forEach(function (a) {
      try {
        var url = new URL(a.getAttribute("href"), window.location.origin);
        url.searchParams.set("ref", ref);
        a.setAttribute("href", url.toString());
      } catch (_e) {}
    });
  }

  var activeRef = getActiveReferral();
  decorateAltaLinks(activeRef);

  // Mobile menu
  var menuBtn = document.getElementById("mobileMenuBtn");
  var menu = document.getElementById("mobileMenu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var trigger = item.querySelector(".faq-trigger");
    var icon = item.querySelector(".faq-icon");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      var isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });

  // Optional toll-savings mini-calculator (turnero-sin-comision)
  var pRange = document.getElementById("tollCalcPatients");
  var fRange = document.getElementById("tollCalcFee");
  if (pRange && fRange) {
    var pVal = document.getElementById("tollPatientsVal");
    var fVal = document.getElementById("tollFeeVal");
    var moOut = document.getElementById("tollMonthlyOut");
    var yrOut = document.getElementById("tollYearlyOut");
    var updateToll = function () {
      var pts = parseInt(pRange.value, 10) || 0;
      var fee = parseInt(fRange.value, 10) || 0;
      var monthly = pts * fee;
      if (pVal) pVal.textContent = pts + " turnos/mes";
      if (fVal) fVal.textContent = formatARS(fee) + " por turno";
      if (moOut) moOut.textContent = formatARS(monthly);
      if (yrOut) yrOut.textContent = "Ahorro anual para tus pacientes: " + formatARS(monthly * 12);
    };
    pRange.addEventListener("input", updateToll);
    fRange.addEventListener("input", updateToll);
    updateToll();
  }

  // Inline B2B lead form -> POST /api/leads
  var form = document.getElementById("seoLeadForm");
  if (!form) return;
  var errBox = document.getElementById("seoLeadError");
  var okBox = document.getElementById("seoLeadSuccess");
  var codeEl = document.getElementById("seoLeadCode");
  var submitBtn = document.getElementById("seoLeadSubmit");

  form.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    if (errBox) {
      errBox.style.display = "none";
      errBox.textContent = "";
    }
    var contactName = (document.getElementById("slNombre").value || "").trim();
    var clinicName = (document.getElementById("slCentro").value || "").trim();
    var barrio = (document.getElementById("slBarrio").value || "").trim();
    var specialty = (document.getElementById("slEspecialidad").value || "").trim();
    var profs = (document.getElementById("slProfs").value || "3-8 profesionales").trim();
    var system = (document.getElementById("slSistema").value || "WhatsApp manual / Excel").trim();
    var contactRaw = (document.getElementById("slContacto").value || "").trim();
    var hp = (document.getElementById("slWebsiteHp").value || "").trim();
    var isEmail = contactRaw.indexOf("@") !== -1 && contactRaw.indexOf(".") !== -1;
    var digits = contactRaw.replace(/\D/g, "");

    if (contactName.length < 2 || clinicName.length < 2 || barrio.length < 2 || specialty.length < 2 || (!isEmail && digits.length < 6)) {
      if (errBox) {
        errBox.textContent = "Completá tu nombre, centro, barrio, especialidad y un WhatsApp o email válido.";
        errBox.style.display = "block";
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando solicitud...";
    }
    try {
      var res = await fetch(LEADS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website_hp: hp,
          contactName: contactName,
          clinicName: clinicName,
          barrio: barrio,
          professionalsRange: profs,
          specialty: specialty,
          currentSystem: system,
          contactEmail: isEmail ? contactRaw : "",
          contactWhatsapp: isEmail ? "" : contactRaw,
          source: form.getAttribute("data-source") || "clino-seo-page",
          referredBy: getActiveReferral()
        })
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        throw new Error(data.error || "No se pudo registrar la solicitud.");
      }
      if (codeEl) codeEl.textContent = data.id || "ok";
      if (okBox) okBox.style.display = "block";
      form.reset();
    } catch (err) {
      if (errBox) {
        errBox.textContent = (err && err.message) ? err.message : "Error de conexión. También podés activar en clino-app-khaki.vercel.app/alta.";
        errBox.style.display = "block";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Activar piloto 60 días sin cargo";
      }
    }
  });
})();
