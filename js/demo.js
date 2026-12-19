/* Demo con datos FICTICIOS: panel de pedidos */
(function () {
  "use strict";

  var data = [
    { centro: "Madrid",    pedidos: 128, importe: 84200, retrasos: 9 },
    { centro: "Barcelona", pedidos: 96,  importe: 61500, retrasos: 7 },
    { centro: "Valencia",  pedidos: 74,  importe: 40800, retrasos: 4 },
    { centro: "Sevilla",   pedidos: 52,  importe: 29900, retrasos: 5 },
    { centro: "Bilbao",    pedidos: 61,  importe: 37400, retrasos: 3 }
  ];

  var stamp = new Date();
  var selected = "all";

  function fmt(n) {
    return n.toLocaleString(AX.lang() === "es" ? "es-ES" : "en-GB");
  }

  function cell(tag, text, cls) {
    var el = document.createElement(tag);
    el.textContent = text;
    if (cls) { el.className = cls; }
    return el;
  }

  function buildSelect() {
    var sel = document.getElementById("filter");
    sel.innerHTML = "";
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = AX.t("demoAll");
    sel.appendChild(all);
    data.forEach(function (d) {
      var o = document.createElement("option");
      o.value = d.centro;
      o.textContent = d.centro;
      sel.appendChild(o);
    });
    sel.value = selected;
  }

  function render() {
    buildSelect();

    var rows = data.filter(function (d) { return selected === "all" || d.centro === selected; });
    var totalOrders = 0, totalAmount = 0, totalDelays = 0, max = 1;
    rows.forEach(function (d) {
      totalOrders += d.pedidos;
      totalAmount += d.importe;
      totalDelays += d.retrasos;
      if (d.pedidos > max) { max = d.pedidos; }
    });
    var pct = totalOrders ? Math.round(totalDelays / totalOrders * 100) : 0;

    document.getElementById("kpi-orders").textContent = fmt(totalOrders);
    document.getElementById("kpi-amount").textContent = fmt(totalAmount) + " \u20AC";
    document.getElementById("kpi-delay").textContent = pct + " %";

    var tbody = document.getElementById("rows");
    tbody.innerHTML = "";
    rows.forEach(function (d) {
      var tr = document.createElement("tr");
      tr.appendChild(cell("td", d.centro));
      tr.appendChild(cell("td", fmt(d.pedidos), "num"));
      tr.appendChild(cell("td", fmt(d.importe) + " \u20AC", "num"));
      tr.appendChild(cell("td", String(d.retrasos), "num"));
      var barTd = document.createElement("td");
      barTd.className = "bar-cell";
      var bar = document.createElement("div");
      bar.className = "bar";
      bar.style.width = Math.round(d.pedidos / max * 100) + "%";
      barTd.appendChild(bar);
      tr.appendChild(barTd);
      tbody.appendChild(tr);
    });

    document.getElementById("stamp").textContent =
      AX.t("lastUpdate") + stamp.toLocaleTimeString(AX.lang() === "es" ? "es-ES" : "en-GB");
  }

  function simulate() {
    data.forEach(function (d) {
      var f = 0.9 + Math.random() * 0.2;
      d.pedidos = Math.max(1, Math.round(d.pedidos * f));
      d.importe = Math.max(100, Math.round(d.importe * f));
      d.retrasos = Math.max(0, Math.min(d.pedidos, d.retrasos + Math.round(Math.random() * 2 - 1)));
    });
    stamp = new Date();
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("filter").addEventListener("change", function (e) {
      selected = e.target.value;
      render();
    });
    document.getElementById("refresh").addEventListener("click", simulate);
    AX.onChange(render);
    render();
  });
})();
