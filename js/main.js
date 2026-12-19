/* Autolynex - traducciones ES/EN y utilidades comunes */
(function () {
  "use strict";

  var dict = {
    es: {
      pageTitle: "Autolynex | Automatización de informes con Python, Excel y SAP",
      demoTitle: "Demo | Autolynex",
      navServices: "Servicios",
      navProcess: "Cómo trabajo",
      navDemo: "Demo",
      navContact: "Contacto",
      langBtn: "EN",
      heroTitle1: "Menos Excel manual.",
      heroTitle2: "Más tiempo para decidir.",
      heroLead: "Automatizo informes y extracción de datos con Python: de SAP y Excel a un panel que se actualiza solo.",
      ctaContact: "Hablemos",
      ctaDemo: "Ver la demo",
      servicesTitle: "Qué hago",
      servicesSub: "Tres cosas concretas, pensadas para equipos que repiten los mismos informes cada semana.",
      s1t: "Informes en Excel",
      s1p: "Convierto informes que se hacen a mano en un proceso automático, repetible y sin errores de copiar y pegar.",
      s2t: "Datos de SAP",
      s2p: "Exportaciones programadas y, cuando hace falta, scripts que manejan SAP GUI para traer los datos a Excel.",
      s3t: "Paneles en vivo",
      s3p: "Una página web sencilla que muestra los datos actualizados, para que todo el equipo vea lo mismo.",
      s4t: "Instalación fácil",
      s4p: "Un instalador que prepara lo necesario en cada equipo, para que el resto del equipo no tenga que configurar nada.",
      processTitle: "Cómo trabajo",
      processSub: "Un proceso corto y claro, sin sorpresas.",
      p1t: "Conversación",
      p1p: "Me cuentas qué informe te quita más tiempo y de dónde salen los datos.",
      p2t: "Piloto",
      p2p: "Automatizo un caso pequeño para que veas el resultado antes de ir más lejos.",
      p3t: "Automatización",
      p3p: "Amplío el proceso, con documentación y un panel o fichero final listo para usar.",
      p4t: "Soporte",
      p4p: "Ajustes y resolución de dudas para que el proceso siga funcionando.",
      noticeTitle: "Datos y privacidad",
      noticeText: "Las demos de esta web usan siempre datos ficticios. No publico ni reutilizo datos ni código de ningún cliente o empresa.",
      pilotTitle: "Primeros proyectos piloto",
      pilotText: "Estoy empezando y busco primeros casos reales. Si tienes un informe repetitivo en Excel o SAP, cuéntamelo.",
      contactTitle: "Contacto",
      contactText: "Escríbeme y cuéntame qué informe te quita más tiempo:",
      footerText: "Automatización de datos con Python",
      demoHeading: "Demo: panel de pedidos",
      demoSub: "Un ejemplo de cómo se vería un panel automático. Todos los datos son ficticios.",
      demoFilter: "Centro",
      demoAll: "Todos",
      demoRefresh: "Simular actualización",
      kpiOrders: "Pedidos",
      kpiAmount: "Importe",
      kpiDelay: "Con retraso",
      colCenter: "Centro",
      colOrders: "Pedidos",
      colAmount: "Importe",
      colDelay: "Retrasos",
      lastUpdate: "Última actualización: ",
      backHome: "Volver al inicio",
      notFoundTitle: "Página no encontrada",
      notFoundText: "La página que buscas no existe."
    },
    en: {
      pageTitle: "Autolynex | Reporting automation with Python, Excel and SAP",
      demoTitle: "Demo | Autolynex",
      navServices: "Services",
      navProcess: "How I work",
      navDemo: "Demo",
      navContact: "Contact",
      langBtn: "ES",
      heroTitle1: "Less manual Excel.",
      heroTitle2: "More time to decide.",
      heroLead: "I automate reports and data extraction with Python: from SAP and Excel to a dashboard that updates itself.",
      ctaContact: "Let's talk",
      ctaDemo: "See the demo",
      servicesTitle: "What I do",
      servicesSub: "Three concrete things, built for teams that repeat the same reports every week.",
      s1t: "Excel reports",
      s1p: "I turn reports made by hand into an automatic, repeatable process without copy-paste mistakes.",
      s2t: "SAP data",
      s2p: "Scheduled exports and, when needed, scripts that drive SAP GUI to bring the data into Excel.",
      s3t: "Live dashboards",
      s3p: "A simple web page that shows up-to-date data, so the whole team sees the same numbers.",
      s4t: "Easy setup",
      s4p: "An installer that prepares everything on each computer, so the rest of the team configures nothing.",
      processTitle: "How I work",
      processSub: "A short, clear process with no surprises.",
      p1t: "Conversation",
      p1p: "You tell me which report takes the most time and where the data comes from.",
      p2t: "Pilot",
      p2p: "I automate one small case so you can see the result before going further.",
      p3t: "Automation",
      p3p: "I extend the process, with documentation and a final dashboard or file ready to use.",
      p4t: "Support",
      p4p: "Adjustments and answers to questions so the process keeps working.",
      noticeTitle: "Data and privacy",
      noticeText: "The demos on this site always use fictional data. I never publish or reuse data or code from any client or company.",
      pilotTitle: "First pilot projects",
      pilotText: "I am just starting and looking for first real cases. If you have a repetitive Excel or SAP report, tell me about it.",
      contactTitle: "Contact",
      contactText: "Write to me and tell me which report takes the most time:",
      footerText: "Data automation with Python",
      demoHeading: "Demo: orders dashboard",
      demoSub: "An example of what an automatic dashboard could look like. All data is fictional.",
      demoFilter: "Site",
      demoAll: "All",
      demoRefresh: "Simulate update",
      kpiOrders: "Orders",
      kpiAmount: "Amount",
      kpiDelay: "Delayed",
      colCenter: "Site",
      colOrders: "Orders",
      colAmount: "Amount",
      colDelay: "Delays",
      lastUpdate: "Last update: ",
      backHome: "Back to home",
      notFoundTitle: "Page not found",
      notFoundText: "The page you are looking for does not exist."
    }
  };

  var lang = "es";
  try {
    var saved = localStorage.getItem("ax-lang");
    if (saved === "es" || saved === "en") {
      lang = saved;
    } else if (navigator.language && navigator.language.toLowerCase().indexOf("es") !== 0) {
      lang = "en";
    }
  } catch (e) { /* sin almacenamiento: se queda en espanol */ }

  var listeners = [];

  function t(key) {
    return (dict[lang] && dict[lang][key]) || key;
  }

  function apply() {
    document.documentElement.lang = lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }
    var titleKey = document.body.getAttribute("data-title-key");
    if (titleKey) { document.title = t(titleKey); }
    for (var j = 0; j < listeners.length; j++) { listeners[j](); }
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem("ax-lang", lang); } catch (e) { /* nada */ }
    apply();
  }

  window.AX = {
    t: t,
    lang: function () { return lang; },
    onChange: function (fn) { listeners.push(fn); }
  };

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("lang-btn");
    if (btn) {
      btn.addEventListener("click", function () { setLang(lang === "es" ? "en" : "es"); });
    }
    var year = document.getElementById("year");
    if (year) { year.textContent = new Date().getFullYear(); }
    apply();
  });
})();
