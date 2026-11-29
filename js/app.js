(function () {
  "use strict";

  var LG = localStorage.getItem("lang") === "en" ? "en" : "ar";
  var D = window.CAMPUS || [];
  var CATS = window.CATS || {};
  var P = location.pathname.split("/").pop() || "index.html";
  if (!P || P === "/") P = "index.html";

  var T = {
    ar: {
      home: "الرئيسية",
      map: "الخريطة",
      ask: "اسأل جامعتك",
      dir: "دليل الجامعة",
      slogan: "جامعتك على بُعد نقرة واحدة",
      desc: "دليلك لمعرفة أماكن الكليات والمباني والخدمات داخل جامعة الحسين بن طلال في معان.",
      ph: "وين بدك تروح اليوم؟",
      cta: "استكشف خريطة الجامعة",
      sub: "مواقع الكليات والمباني والخدمات داخل الحرم الجامعي",
      find: "ابحث عن مكان أو خدمة",
      dsub: "استكشف كليات الجامعة ومرافقها وخدماتها.",
      det: "عرض التفاصيل",
      onmap: "عرض على الخريطة",
      dirs: "الحصول على الاتجاهات",
      setdest: "اجعلها الوجهة",
      welcome: "مرحباً! أنا مساعد جامعتك، كيف بقدر أساعدك اليوم؟",
      pop: "الخدمات الشائعة",
      nofaq: "الأسئلة الشائعة ستُضاف قريباً.",
      nocoord: "إحداثيات هذا الموقع غير متوفرة بعد على الخريطة.",
      noroute: "بيانات مسار المشاة الموثوقة غير متوفرة حالياً، تم تحديد المواقع على الخريطة دون رسم مسار غير موثق.",
      routebad: "تعذر جلب مسار المشاة من خدمة التوجيه، تم الاكتفاء بتحديد المواقع على الخريطة.",
      navtitle: "التنقل والاتجاهات داخل الحرم الجامعي",
      from: "نقطة البداية",
      to: "الوجهة",
      chooseDest: "اختر الوجهة...",
      myloc: "موقعي الحالي",
      go: "عرض الاتجاهات",
      locbtn: "تحديد موقعي الحالي",
      locfound: "تم تحديد موقعك الحالي على الخريطة.",
      locdeny: "تعذر الوصول لموقعك الحالي، يرجى اختيار نقطة البداية يدوياً.",
      locunsup: "المتصفح لا يدعم تحديد الموقع الجغرافي، اختر نقطة البداية يدوياً.",
      needdest: "يرجى اختيار الوجهة أولاً.",
      none: "لا توجد نتائج مطابقة.",
      close: "إغلاق",
      depts: "الأقسام المتوفرة",
      servs: "الخدمات المتوفرة",
      nophoto: "لا تتوفر صورة حالياً",
      foot: "جامعة الحسين بن طلال",
      place: "معان، الأردن",
      lang: "English",
      show: "عرض الموقع على الخريطة",
      dmapTitle: "الخريطة الرقمية الرسمية للحرم الجامعي",
      dmapOpen: "فتح الخريطة الرقمية",
      itemsCount: "مواقع",
      walkDist: "المسافة التقديرية للمشي",
      walkTime: "الوقت التقديري للوصول",
      meters: "م",
      mins: "دقيقة",
      qa: [
        { href: "map.html", icon: "map", title: "خريطة الحرم الجامعي", desc: "استعرض مواقع الكليات والمباني والخدمات على الخريطة." },
        { href: "directory.html", icon: "dir", title: "دليل الجامعة", desc: "تصفح الكليات والمرافق والإدارات مع صورها وتفاصيلها." },
        { href: "assistant.html", icon: "ask", title: "اسأل جامعتك", desc: "تصفح الأسئلة الشائعة والخدمات الطلابية السريعة." },
        { href: "directory.html?cat=college", icon: "college", title: "كليات الجامعة", desc: "وصول سريع إلى جميع كليات الجامعة ومواقعها." }
      ]
    },
    en: {
      home: "Home",
      map: "Map",
      ask: "Ask AHU",
      dir: "Directory",
      slogan: "Your university, one click away",
      desc: "Your guide to colleges, buildings and services at Al-Hussein Bin Talal University in Ma'an.",
      ph: "Where do you want to go today?",
      cta: "Explore the campus map",
      sub: "Colleges, buildings and services on campus",
      find: "Search for a place or service",
      dsub: "Explore the university's colleges, facilities and services.",
      det: "View details",
      onmap: "Show on map",
      dirs: "Get directions",
      setdest: "Set as destination",
      welcome: "Hi! I'm your university assistant, how can I help you today?",
      pop: "Popular services",
      nofaq: "Frequently asked questions will be added soon.",
      nocoord: "Coordinates for this location are not available yet on the map.",
      noroute: "Verified pedestrian routing data is currently unavailable; locations are marked without drawing an unverified path.",
      routebad: "Could not load pedestrian route from routing service; locations are marked on the map.",
      navtitle: "Campus Navigation & Directions",
      from: "Start point",
      to: "Destination",
      chooseDest: "Select destination...",
      myloc: "My current location",
      go: "Get directions",
      locbtn: "Use my location",
      locfound: "Your current location is marked on the map.",
      locdeny: "Could not access your location; please select a starting point manually.",
      locunsup: "Geolocation is not supported by your browser; select a start point manually.",
      needdest: "Please select a destination first.",
      none: "No matching results found.",
      close: "Close",
      depts: "Available departments",
      servs: "Available services",
      nophoto: "No photo available",
      foot: "Al-Hussein Bin Talal University",
      place: "Ma'an, Jordan",
      lang: "العربية",
      show: "Show location on map",
      dmapTitle: "Official Digital Campus Map",
      dmapOpen: "Open digital map",
      itemsCount: "locations",
      walkDist: "Walking distance",
      walkTime: "Estimated arrival",
      meters: "m",
      mins: "min",
      qa: [
        { href: "map.html", icon: "map", title: "Campus Map", desc: "Explore colleges, buildings, and services on the interactive map." },
        { href: "directory.html", icon: "dir", title: "Campus Directory", desc: "Browse colleges, facilities, and services with photos and details." },
        { href: "assistant.html", icon: "ask", title: "Ask AHU", desc: "Browse verified FAQs and quick access to popular services." },
        { href: "directory.html?cat=college", icon: "college", title: "University Colleges", desc: "Quick access to all AHU colleges and their locations." }
      ]
    }
  };

  function t(k) {
    return T[LG][k];
  }

  function nm(x) {
    return LG === "ar" ? x.ar : x.en;
  }

  function ds(x) {
    return LG === "ar" ? (x.desc || "") : (x.descEn || x.desc || "");
  }

  function ci(k) {
    return CATS[k] ? CATS[k][LG] : k;
  }

  function byId(id) {
    for (var i = 0; i < D.length; i++) {
      if (D[i].id === id) return D[i];
    }
    return null;
  }

  function $(sel) {
    return document.querySelector(sel);
  }

  function el(tag, props, kids) {
    var e = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (k === "text") e.textContent = props[k];
        else if (k === "on") e.addEventListener("click", props[k]);
        else if (k === "htmlNode") e.appendChild(props[k]);
        else if (props[k] !== null && props[k] !== undefined) e.setAttribute(k, props[k]);
      });
    }
    (kids || []).forEach(function (c) {
      if (c) e.appendChild(c);
    });
    return e;
  }

  function svgIcon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var shapes = {
      pin: [["path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }], ["circle", { cx: "12", cy: "10", r: "3" }]],
      map: [["polygon", { points: "1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" }], ["line", { x1: "8", y1: "2", x2: "8", y2: "18" }], ["line", { x1: "16", y1: "6", x2: "16", y2: "22" }]],
      dir: [["rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }], ["rect", { x: "14", y: "3", width: "7", height: "7", rx: "1" }], ["rect", { x: "14", y: "14", width: "7", height: "7", rx: "1" }], ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }]],
      ask: [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }], ["line", { x1: "12", y1: "17", x2: "12.01", y2: "17" }]],
      college: [["path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }], ["path", { d: "M6 12v5c3 3 9 3 12 0v-5" }]],
      all: [["circle", { cx: "12", cy: "12", r: "9" }], ["line", { x1: "8", y1: "12", x2: "16", y2: "12" }]],
      admin: [["path", { d: "M3 21h18" }], ["path", { d: "M5 21V7l8-4v18" }], ["path", { d: "M19 21V11l-6-4" }]],
      lab: [["path", { d: "M9 3h6" }], ["path", { d: "M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" }]],
      public: [["path", { d: "M3 21h18" }], ["path", { d: "M5 21V10l7-6 7 6v11" }], ["path", { d: "M9 21v-6h6v6" }]],
      food: [["path", { d: "M18 8h1a4 4 0 0 1 0 8h-1" }], ["path", { d: "M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" }], ["line", { x1: "6", y1: "1", x2: "6", y2: "4" }], ["line", { x1: "10", y1: "1", x2: "10", y2: "4" }], ["line", { x1: "14", y1: "1", x2: "14", y2: "4" }]],
      chev: [["polyline", { points: "6 9 12 15 18 9" }]],
      locate: [["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "M12 2v3M12 19v3M2 12h3M19 12h3" }], ["circle", { cx: "12", cy: "12", r: "7" }]]
    };

    (shapes[name] || shapes.pin).forEach(function (item) {
      var node = document.createElementNS(ns, item[0]);
      Object.keys(item[1]).forEach(function (attr) {
        node.setAttribute(attr, item[1][attr]);
      });
      svg.appendChild(node);
    });
    return svg;
  }

  function findLocations(query) {
    var q = (query || "").trim().toLowerCase();
    if (!q) return D.slice();
    return D.filter(function (x) {
      var hay = [
        x.ar,
        x.en,
        x.desc || "",
        x.descEn || "",
        ci(x.cat),
        (x.departments || []).join(" "),
        (x.services || []).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) > -1;
    });
  }

  // Document language, direction & global branding ("وينك؟" only)
  document.documentElement.lang = LG;
  document.documentElement.dir = LG === "ar" ? "rtl" : "ltr";
  document.title = "وينك؟";

  // Header & Footer
  var pages = [
    ["index.html", "home"],
    ["map.html", "map"],
    ["assistant.html", "ask"],
    ["directory.html", "dir"]
  ];

  var nav = el("nav", {}, pages.map(function (p) {
    return el("a", {
      href: p[0],
      text: t(p[1]),
      class: P === p[0] ? "on" : ""
    });
  }));

  nav.appendChild(el("button", {
    type: "button",
    class: "lang-btn",
    text: t("lang"),
    on: function () {
      localStorage.setItem("lang", LG === "ar" ? "en" : "ar");
      location.reload();
    }
  }));

  var logo = el("a", { class: "logo", href: "index.html" }, [
    svgIcon("pin"),
    el("span", { text: "وينك؟" })
  ]);

  $("header").appendChild(el("div", { class: "header-inner" }, [logo, nav]));
  $("footer").textContent = "© " + t("foot") + " — " + t("place") + " — ahu.edu.jo";

  // Details Modal (shared between Directory & Map)
  var dialog = $("dialog");
  if (dialog) {
    dialog.addEventListener("click", function (ev) {
      if (ev.target === dialog) dialog.close();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && dialog.open) dialog.close();
    });
  }

  function openModal(x) {
    if (!dialog || !x) return;
    dialog.textContent = "";

    var media = el("div", { class: "modal-media" });
    if (x.img) {
      media.appendChild(el("img", { src: "images/" + x.img, alt: nm(x), loading: "lazy" }));
    }
    // Close button always visible, inside media or above body
    var closeBtn = el("button", {
      type: "button",
      class: x.img ? "modal-close-x" : "modal-close-x no-img",
      "aria-label": t("close"),
      text: "×",
      on: function () { dialog.close(); }
    });
    media.appendChild(closeBtn);
    dialog.appendChild(media);

    var body = el("div", { class: "b" }, [
      el("span", { class: "tag", text: ci(x.cat) }),
      el("h2", { text: nm(x) })
    ]);

    var description = ds(x);
    if (description) {
      body.appendChild(el("p", { text: description }));
    }

    var depts = LG === "ar" ? (x.departments || []) : (x.departmentsEn || x.departments || []);
    if (depts.length) {
      body.appendChild(el("div", { class: "modal-section" }, [
        el("h3", { text: t("depts") }),
        el("ul", {}, depts.map(function (d) { return el("li", { text: d }); }))
      ]));
    }

    var servs = LG === "ar" ? (x.services || []) : (x.servicesEn || x.services || []);
    if (servs.length) {
      body.appendChild(el("div", { class: "modal-section" }, [
        el("h3", { text: t("servs") }),
        el("ul", {}, servs.map(function (s) { return el("li", { text: s }); }))
      ]));
    }

    body.appendChild(el("div", { class: "modal-actions" }, [
      el("a", { class: "btn p", href: "map.html?loc=" + encodeURIComponent(x.id), text: t("onmap") }),
      el("a", { class: "btn", href: "map.html?loc=" + encodeURIComponent(x.id) + "&route=1", text: t("dirs") }),
      el("button", { type: "button", text: t("close"), on: function () { dialog.close(); } })
    ]));

    dialog.appendChild(body);
    dialog.showModal();
  }

  function createCard(x) {
    var media = el("div", { class: "card-media" });
    if (x.img) {
      media.appendChild(el("img", {
        src: "images/" + x.img,
        alt: nm(x),
        loading: "lazy"
      }));
    } else {
      media.appendChild(el("div", { class: "card-placeholder" }, [
        svgIcon(x.cat),
        el("span", { text: t("nophoto") })
      ]));
    }

    var cardBody = el("div", { class: "b" }, [
      el("span", { class: "tag", text: ci(x.cat) }),
      el("strong", { text: nm(x) })
    ]);

    var description = ds(x);
    if (description) {
      cardBody.appendChild(el("p", { class: "card-desc", text: description }));
    }

    cardBody.appendChild(el("button", {
      type: "button",
      class: "p",
      text: t("det"),
      on: function () { openModal(x); }
    }));

    return el("div", { class: "card" }, [media, cardBody]);
  }

  function renderCategoryChips(container, activeCat, onSelect) {
    container.textContent = "";
    Object.keys(CATS).forEach(function (k) {
      var btn = el("button", {
        type: "button",
        class: k === activeCat ? "on" : "",
        on: function () { onSelect(k); }
      }, [
        svgIcon(k),
        el("span", { text: ci(k) })
      ]);
      container.appendChild(btn);
    });
  }

  // ==================== HOME PAGE ====================
  if (P === "index.html") {
    $("#slogan").textContent = t("slogan");
    $("#desc").textContent = t("desc");
    $("#cta").textContent = t("cta");

    var homeSearch = $("#q");
    var homeRes = $("#res");
    homeSearch.placeholder = t("ph");

    homeSearch.addEventListener("input", function () {
      homeRes.textContent = "";
      var val = homeSearch.value.trim();
      if (!val) return;
      var matches = findLocations(val).slice(0, 8);
      if (!matches.length) {
        homeRes.appendChild(el("span", { class: "btn", text: t("none") }));
        return;
      }
      matches.forEach(function (x) {
        homeRes.appendChild(el("a", {
          class: "btn",
          href: "map.html?loc=" + encodeURIComponent(x.id),
          text: nm(x)
        }));
      });
    });

    var qaBox = $("#qa");
    t("qa").forEach(function (item) {
      qaBox.appendChild(el("a", { class: "quick-card", href: item.href }, [
        el("div", { class: "quick-icon" }, [svgIcon(item.icon)]),
        el("h3", { text: item.title }),
        el("p", { text: item.desc })
      ]));
    });
  }

  // ==================== DIRECTORY PAGE ====================
  if (P === "directory.html") {
    $("#t").textContent = t("dir");
    $("#sub").textContent = t("dsub");

    var params = new URLSearchParams(location.search);
    var activeCat = CATS[params.get("cat")] ? params.get("cat") : "all";
    var dirQuery = $("#q");
    var dirGrid = $("#grid");
    var dirChips = $("#chips");
    dirQuery.placeholder = t("find");

    function renderDirectory() {
      renderCategoryChips(dirChips, activeCat, function (nextCat) {
        activeCat = nextCat;
        renderDirectory();
      });

      dirGrid.textContent = "";
      var filtered = findLocations(dirQuery.value).filter(function (x) {
        return activeCat === "all" || x.cat === activeCat;
      });

      // Update URL to reflect active filter without reload
      var url = new URL(location.href);
      if (activeCat === "all") url.searchParams.delete("cat");
      else url.searchParams.set("cat", activeCat);
      history.replaceState(null, "", url.toString());

      // Results counter badge
      var counter = $("#dir-count");
      if (counter) {
        counter.textContent = filtered.length + " " + t("itemsCount");
        counter.style.display = filtered.length ? "" : "none";
      }

      if (!filtered.length) {
        dirGrid.appendChild(el("p", { class: "note", text: t("none") }));
        return;
      }

      filtered.forEach(function (x) {
        dirGrid.appendChild(createCard(x));
      });
    }

    dirQuery.addEventListener("input", renderDirectory);
    renderDirectory();

    var locParam = params.get("loc");
    if (locParam) {
      var target = byId(locParam);
      if (target) openModal(target);
    }
  }

  // ==================== ASK AHU PAGE ====================
  if (P === "assistant.html") {
    $("#t").textContent = t("ask");
    $("#w").textContent = t("welcome");

    var faqBox = $("#faq");
    var faqs = window.FAQ || [];

    if (!faqs.length) {
      faqBox.appendChild(el("p", { class: "note", text: t("nofaq") }));
    } else {
      faqs.forEach(function (item) {
        var content = item[LG] || item.ar;
        if (!content) return;

        var ansDiv = el("div", { class: "q-ans", hidden: "" }, [
          el("p", { text: content.a })
        ]);

        if (item.loc && byId(item.loc)) {
          ansDiv.appendChild(el("a", {
            class: "btn p",
            href: "map.html?loc=" + encodeURIComponent(item.loc),
            text: t("show")
          }));
        }

        var qBtn = el("button", {
          type: "button",
          "aria-expanded": "false",
          on: function () {
            var isOpen = !ansDiv.hidden;
            ansDiv.hidden = isOpen;
            qBtn.setAttribute("aria-expanded", String(!isOpen));
          }
        }, [
          el("span", { text: content.q }),
          svgIcon("chev")
        ]);

        faqBox.appendChild(el("div", { class: "q" }, [qBtn, ansDiv]));
      });
    }

    $("#pop").textContent = t("pop");
    var popGrid = $("#popg");
    Object.keys(CATS).filter(function (k) { return k !== "all"; }).forEach(function (k) {
      var count = D.filter(function (x) { return x.cat === k; }).length;
      popGrid.appendChild(el("a", {
        class: "pop-card",
        href: "directory.html?cat=" + encodeURIComponent(k)
      }, [
        el("div", { class: "pop-card-icon" }, [svgIcon(k)]),
        el("div", {}, [
          el("strong", { text: ci(k) }),
          el("span", { text: count + " " + t("itemsCount") })
        ])
      ]));
    });
  }

  // ==================== MAP PAGE ====================
  if (P === "map.html") {
    $("#t").textContent = t("map");
    $("#sub").textContent = t("sub");
    $("#q").placeholder = t("find");
    $("#locate-btn").appendChild(svgIcon("locate"));
    $("#locate-btn").appendChild(el("span", { text: t("locbtn") }));
    $("#nav-title").textContent = t("navtitle");
    $("#from-lbl").textContent = t("from");
    $("#to-lbl").textContent = t("to");
    $("#go").textContent = t("go");
    $("#dmap-title").textContent = t("dmapTitle");
    $("#dmap-link").textContent = t("dmapOpen");

    var mapChips = $("#chips");
    var mapRes = $("#map-res");
    var msg = $("#msg");
    var fromSel = $("#from");
    var toSel = $("#to");
    var Lf = window.L;
    var activeMapCat = "all";
    var markers = {};
    var userMarker = null;
    var routeLayer = null;
    var mapInstance = null;

    function setMsg(text, isOk) {
      msg.textContent = text || "";
      msg.className = isOk ? "note ok" : "note";
    }

    fromSel.appendChild(el("option", { value: "me", text: t("myloc") }));
    toSel.appendChild(el("option", { value: "", text: t("chooseDest") }));
    D.forEach(function (x) {
      fromSel.appendChild(el("option", { value: x.id, text: nm(x) }));
      toSel.appendChild(el("option", { value: x.id, text: nm(x) }));
    });

    function buildPopupContent(x) {
      var box = el("div", { class: "popup-box" });
      if (x.img) {
        box.appendChild(el("img", { src: "images/" + x.img, alt: nm(x) }));
      }
      box.appendChild(el("span", { class: "tag", text: ci(x.cat) }));
      box.appendChild(el("strong", { text: nm(x) }));
      if (ds(x)) {
        box.appendChild(el("div", { text: ds(x) }));
      }
      box.appendChild(el("div", { class: "popup-actions" }, [
        el("button", {
          type: "button",
          on: function () { openModal(x); }
        }, [el("span", { text: t("det") })]),
        el("button", {
          type: "button",
          class: "p",
          on: function () {
            toSel.value = x.id;
            runNavigation();
          }
        }, [el("span", { text: t("setdest") })])
      ]));
      return box;
    }

    if (Lf) {
      mapInstance = Lf.map("map").setView([30.2665, 35.6801], 16);
      Lf.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        subdomains: "abcd",
        attribution: "© <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors © <a href='https://carto.com/'>CARTO</a>"
      }).addTo(mapInstance);

      // Map Legend
      var legend = Lf.control({ position: LG === "ar" ? "bottomleft" : "bottomright" });
      legend.onAdd = function () {
        var div = document.createElement("div");
        div.className = "map-legend";
        var catKeys = Object.keys(CATS).filter(function (k) { return k !== "all"; });
        div.innerHTML = catKeys.map(function (k) {
          return '<div><span class="legend-dot ' + k + '"></span>' + ci(k) + '</div>';
        }).join("");
        return div;
      };
      legend.addTo(mapInstance);

      D.forEach(function (x) {
        if (typeof x.lat === "number" && typeof x.lng === "number") {
          var icon = Lf.divIcon({
            className: "",
            html: '<div class="ahu-pin ' + x.cat + '"><span></span></div>',
            iconSize: [30, 30],
            iconAnchor: [15, 30],
            popupAnchor: [0, -28]
          });
          var mk = Lf.marker([x.lat, x.lng], { icon: icon }).bindPopup(buildPopupContent(x));
          mk.addTo(mapInstance);
          markers[x.id] = mk;
        }
      });
    }

    function refreshMapMarkers() {
      renderCategoryChips(mapChips, activeMapCat, function (nextCat) {
        activeMapCat = nextCat;
        refreshMapMarkers();
      });

      if (!mapInstance) return;
      var qVal = $("#q").value.trim().toLowerCase();
      D.forEach(function (x) {
        var mk = markers[x.id];
        if (!mk) return;
        var matchesCat = activeMapCat === "all" || x.cat === activeMapCat;
        var matchesQuery = !qVal || findLocations(qVal).indexOf(x) > -1;
        if (matchesCat && matchesQuery) {
          if (!mapInstance.hasLayer(mk)) mk.addTo(mapInstance);
        } else {
          if (mapInstance.hasLayer(mk)) mapInstance.removeLayer(mk);
        }
      });
    }

    function selectLocation(id) {
      var x = byId(id);
      if (!x) return;
      if (typeof x.lat !== "number" || typeof x.lng !== "number" || !mapInstance || !markers[id]) {
        setMsg(t("nocoord"), false);
        return;
      }
      if (!mapInstance.hasLayer(markers[id])) {
        activeMapCat = "all";
        refreshMapMarkers();
      }
      setMsg("", false);
      mapInstance.setView([x.lat, x.lng], 18);
      markers[id].openPopup();
    }

    function clearRoute() {
      if (routeLayer && mapInstance) {
        mapInstance.removeLayer(routeLayer);
        routeLayer = null;
      }
    }

    function showUserMarker(lat, lng) {
      if (!mapInstance || !Lf) return;
      if (userMarker) mapInstance.removeLayer(userMarker);
      var uIcon = Lf.divIcon({
        className: "",
        html: '<div class="ahu-pin user"><span></span></div>',
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -28]
      });
      userMarker = Lf.marker([lat, lng], { icon: uIcon }).addTo(mapInstance).bindPopup(t("myloc"));
    }

    function performVerifiedRouting(startLat, startLng, dest) {
      clearRoute();
      if (mapInstance && Lf) {
        var bounds = Lf.latLngBounds([[startLat, startLng], [dest.lat, dest.lng]]);
        mapInstance.fitBounds(bounds, { padding: [50, 50], maxZoom: 18 });
        if (markers[dest.id]) markers[dest.id].openPopup();
      }

      var routingUrl = (window.CONFIG && window.CONFIG.routingUrl) ? window.CONFIG.routingUrl.trim() : "";
      if (!routingUrl) {
        setMsg(t("noroute"), false);
        return;
      }

      var url = routingUrl
        + (routingUrl.indexOf("?") > -1 ? "&" : "?")
        + "from=" + encodeURIComponent(startLat + "," + startLng)
        + "&to=" + encodeURIComponent(dest.lat + "," + dest.lng);

      fetch(url)
        .then(function (r) {
          if (!r.ok) throw new Error("Routing HTTP " + r.status);
          return r.json();
        })
        .then(function (data) {
          if (!data || !Array.isArray(data.coords) || data.coords.length < 2) {
            setMsg(t("noroute"), false);
            return;
          }
          if (mapInstance && Lf) {
            routeLayer = Lf.polyline(data.coords, { color: "#1f5e3b", weight: 5, opacity: 0.85 }).addTo(mapInstance);
            mapInstance.fitBounds(routeLayer.getBounds(), { padding: [45, 45] });
          }
          var parts = [];
          if (typeof data.distanceMeters === "number") {
            parts.push(t("walkDist") + ": " + Math.round(data.distanceMeters) + " " + t("meters"));
          }
          if (typeof data.durationSeconds === "number") {
            parts.push(t("walkTime") + ": " + Math.max(1, Math.round(data.durationSeconds / 60)) + " " + t("mins"));
          }
          setMsg(parts.length ? parts.join(" — ") : t("noroute"), parts.length > 0);
        })
        .catch(function () {
          setMsg(t("routebad"), false);
        });
    }

    function runNavigation() {
      clearRoute();
      var dest = byId(toSel.value);
      if (!dest) {
        setMsg(t("needdest"), false);
        return;
      }
      if (typeof dest.lat !== "number" || typeof dest.lng !== "number") {
        setMsg(t("nocoord"), false);
        return;
      }

      if (fromSel.value === "me") {
        if (!navigator.geolocation) {
          setMsg(t("locunsup"), false);
          fromSel.focus();
          return;
        }
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            var lat = pos.coords.latitude;
            var lng = pos.coords.longitude;
            showUserMarker(lat, lng);
            performVerifiedRouting(lat, lng, dest);
          },
          function () {
            setMsg(t("locdeny"), false);
            fromSel.focus();
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
        return;
      }

      var start = byId(fromSel.value);
      if (!start || typeof start.lat !== "number" || typeof start.lng !== "number") {
        setMsg(t("nocoord"), false);
        return;
      }
      performVerifiedRouting(start.lat, start.lng, dest);
    }

    $("#locate-btn").addEventListener("click", function () {
      if (!navigator.geolocation) {
        setMsg(t("locunsup"), false);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var lat = pos.coords.latitude;
          var lng = pos.coords.longitude;
          showUserMarker(lat, lng);
          if (mapInstance) mapInstance.setView([lat, lng], 17);
          if (userMarker) userMarker.openPopup();
          fromSel.value = "me";
          setMsg(t("locfound"), true);
        },
        function () {
          setMsg(t("locdeny"), false);
          fromSel.focus();
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });

    $("#go").addEventListener("click", runNavigation);

    $("#q").addEventListener("input", function () {
      refreshMapMarkers();
      mapRes.textContent = "";
      var val = this.value.trim();
      if (!val) return;
      var matches = findLocations(val).filter(function (x) {
        return activeMapCat === "all" || x.cat === activeMapCat;
      }).slice(0, 6);
      if (!matches.length) {
        mapRes.appendChild(el("span", { class: "btn", text: t("none") }));
        return;
      }
      matches.forEach(function (x) {
        mapRes.appendChild(el("button", {
          type: "button",
          class: "btn",
          text: nm(x),
          on: function () {
            toSel.value = x.id;
            selectLocation(x.id);
          }
        }));
      });
    });

    refreshMapMarkers();

    var mapParams = new URLSearchParams(location.search);
    var reqLoc = mapParams.get("loc");
    if (reqLoc && byId(reqLoc)) {
      toSel.value = reqLoc;
      selectLocation(reqLoc);
      if (mapParams.get("route") === "1") {
        runNavigation();
      }
    }
  }
})();
