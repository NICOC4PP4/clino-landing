(function () {
  function formatARS(val) {
    return "ARS " + Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function bindOdonto(root) {
    var chairs = root.querySelector("#roiOdontoChairs");
    var noShows = root.querySelector("#roiOdontoNoShows");
    var rate = root.querySelector("#roiOdontoRate");
    var chairsVal = root.querySelector("#roiOdontoChairsVal");
    var noShowsVal = root.querySelector("#roiOdontoNoShowsVal");
    var rateVal = root.querySelector("#roiOdontoRateVal");
    var outMo = root.querySelector("#roiOdontoMonthlyOut");
    var outYr = root.querySelector("#roiOdontoYearlyOut");
    if (!chairs || !noShows || !rate) return;

    function update() {
      var c = parseInt(chairs.value, 10) || 1;
      var ns = parseInt(noShows.value, 10) || 0;
      var r = parseInt(rate.value, 10) || 0;
      // Estimación conservadora: 55% recuperable con seña directa (0% comisión), /turno/[token] y alertas .ics
      var monthly = ns * 4.3 * r * 0.55;
      if (chairsVal) chairsVal.textContent = c + (c === 1 ? " sillón" : " sillones");
      if (noShowsVal) noShowsVal.textContent = ns + " turnos perdidos/sem";
      if (rateVal) rateVal.textContent = formatARS(r);
      if (outMo) outMo.textContent = formatARS(monthly);
      if (outYr) outYr.textContent = "Impacto anual estimado (escenario conservador): " + formatARS(monthly * 12);
    }

    chairs.addEventListener("input", update);
    noShows.addEventListener("input", update);
    rate.addEventListener("input", update);
    update();
  }

  function bindKinesio(root) {
    var boxes = root.querySelector("#roiKineBoxes");
    var cancels = root.querySelector("#roiKineCancels");
    var rate = root.querySelector("#roiKineRate");
    var boxesVal = root.querySelector("#roiKineBoxesVal");
    var cancelsVal = root.querySelector("#roiKineCancelsVal");
    var rateVal = root.querySelector("#roiKineRateVal");
    var outMo = root.querySelector("#roiKineMonthlyOut");
    var outYr = root.querySelector("#roiKineYearlyOut");
    if (!boxes || !cancels || !rate) return;

    function update() {
      var b = parseInt(boxes.value, 10) || 1;
      var cn = parseInt(cancels.value, 10) || 0;
      var r = parseInt(rate.value, 10) || 0;
      // Estimación conservadora: 60% recuperable con lista de espera + cancelación anticipada /turno/[token]
      var monthly = cn * 4.3 * r * 0.6;
      if (boxesVal) boxesVal.textContent = b + (b === 1 ? " box" : " boxes");
      if (cancelsVal) cancelsVal.textContent = cn + " cancelaciones/sem";
      if (rateVal) rateVal.textContent = formatARS(r);
      if (outMo) outMo.textContent = formatARS(monthly);
      if (outYr) outYr.textContent = "Impacto anual estimado recuperando huecos: " + formatARS(monthly * 12);
    }

    boxes.addEventListener("input", update);
    cancels.addEventListener("input", update);
    rate.addEventListener("input", update);
    update();
  }

  function bindCoworking(root) {
    var profs = root.querySelector("#roiCoworkProfs");
    var hours = root.querySelector("#roiCoworkHours");
    var hourVal = root.querySelector("#roiCoworkHourVal");
    var profsVal = root.querySelector("#roiCoworkProfsVal");
    var hoursVal = root.querySelector("#roiCoworkHoursVal");
    var hourValOut = root.querySelector("#roiCoworkHourValOut");
    var outMo = root.querySelector("#roiCoworkMonthlyOut");
    var outYr = root.querySelector("#roiCoworkYearlyOut");
    var outHrs = root.querySelector("#roiCoworkHoursSavedOut");
    if (!profs || !hours || !hourVal) return;

    function update() {
      var p = parseInt(profs.value, 10) || 1;
      var h = parseInt(hours.value, 10) || 0;
      var hv = parseInt(hourVal.value, 10) || 0;
      var savedHrs = Math.round(h * 4.3 * 0.6);
      var monthly = h * 4.3 * hv * 0.6;
      if (profsVal) profsVal.textContent = p + " profesionales";
      if (hoursVal) hoursVal.textContent = h + " hs/sem en mensajes y reglas";
      if (hourValOut) hourValOut.textContent = formatARS(hv) + " / hora";
      if (outMo) outMo.textContent = formatARS(monthly);
      if (outHrs) outHrs.textContent = "≈ " + savedHrs + " hs administrativas liberadas por mes";
      if (outYr) outYr.textContent = "Ahorro operativo anual estimado: " + formatARS(monthly * 12);
    }

    profs.addEventListener("input", update);
    hours.addEventListener("input", update);
    hourVal.addEventListener("input", update);
    update();
  }

  function init() {
    document.querySelectorAll("[data-roi-vertical]").forEach(function (el) {
      var kind = el.getAttribute("data-roi-vertical");
      if (kind === "odontologia") bindOdonto(el);
      else if (kind === "kinesiologia") bindKinesio(el);
      else if (kind === "coworking") bindCoworking(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
