/* The Record: renders data.js into the page and wires every interaction. */
(function () {
  "use strict";

  var R = window.RECORD;
  var root = document.documentElement;
  if (!R) { root.classList.remove("is-opening"); return; }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);

  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(id, cls) { return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function linkOf(key) { return R.links[key] || key; }
  function ext(url) { return 'href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"'; }
  var newTab = '<span class="vh"> (opens in a new tab)</span>';
  var lock = icon("lock", "field-lock");
  var mailto = "mailto:" + R.links.email;
  function smooth() { return reduceMotion.matches ? "auto" : "smooth"; }
  function pad(n) { return String(n).padStart(2, "0"); }
  function stamp(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " +
      pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }

  var updated = new Date(document.lastModified);
  if (isNaN(updated.getTime())) updated = new Date();
  var updatedStamp = stamp(updated);

  var STATE_DOT = { "Active": "on", "Valid": "on", "In Progress": "half", "Always On": "always", "Closed Complete": "off" };
  function stateHtml(s) {
    return '<span class="state"><span class="dot dot--' + (STATE_DOT[s] || "off") + '" aria-hidden="true"></span>' + esc(s) + "</span>";
  }

  /* ---------- Record ---------- */

  function fieldHtml(f, i) {
    var cls = "field" + (f.full ? " field--full" : "") + (f.list ? " field--chips" : "");
    var value;
    if (f.list) {
      value = '<span class="chips">' + f.list.map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("") + "</span>";
    } else if (f.link) {
      value = '<span><a class="ref-link" ' + ext(linkOf(f.link)) + ">" + esc(f.value) +
        '<span class="vh">, verify on Credly (opens in a new tab)</span></a></span>' +
        (f.verified ? '<span class="verified">' + icon("badge") + '<span class="vh">Verified</span></span>' : "");
    } else {
      value = "<span>" + esc(f.value) + "</span>";
    }
    return '<div class="' + cls + '" id="field-' + esc(f.id) + '" data-field-name="' + esc(f.name) + '">' +
      '<dt class="field-label">' + esc(f.label) + "</dt>" +
      '<dd class="field-value sk" style="--i:' + (i + 2) + '" tabindex="-1">' + value + lock + '<span class="vh">, read only</span></dd>' +
      "</div>";
  }

  function renderRecord() {
    var m = R.meta, p = R.person, ph = p.photo;
    $("#record-sheet").innerHTML =
      '<div class="record-head" id="record-head">' +
        '<div class="titlebar-start">' +
          '<button class="icon-btn" type="button" id="more-actions" aria-label="Record actions" aria-haspopup="menu" aria-expanded="false" aria-controls="context-menu">' + icon("more") + "</button>" +
          '<span class="record-table">' + esc(m.tableLabel) + "</span>" +
          '<span class="record-number" data-field-name="number">' + esc(m.number) + "</span>" +
        "</div>" +
        '<div class="ui-actions">' +
          '<a class="btn" ' + ext(R.links.linkedin) + ">LinkedIn" + newTab + "</a>" +
          '<a class="btn" ' + ext(R.links.github) + ">GitHub" + newTab + "</a>" +
          '<a class="btn btn--primary" href="' + esc(mailto) + '">Contact</a>' +
        "</div>" +
        '<div class="identity">' +
          '<picture class="identity-photo sk" style="--i:0">' +
            '<source srcset="' + esc(ph.webp) + '" type="image/webp">' +
            '<img src="' + esc(ph.jpg) + '" alt="Portrait of ' + esc(p.name) + '" width="72" height="72">' +
          "</picture>" +
          '<div class="identity-text">' +
            '<h1 class="record-name sk" id="record-name" style="--i:0"><span>' + esc(p.name) + "</span></h1>" +
            '<span class="pill sk" style="--i:1" data-field-name="state"><span class="dot dot--' + (STATE_DOT[p.state] || "off") + '" aria-hidden="true"></span><span><span class="vh">State: </span>' + esc(p.state) + "</span></span>" +
          "</div>" +
        "</div>" +
      "</div>" +
      '<h2 class="vh">Details</h2><dl class="fields">' + R.fields.map(fieldHtml).join("") + "</dl>";
  }

  /* ---------- Related lists ---------- */

  var LISTS = [
    {
      key: "experience", cls: "list--experience", rowId: "number", sorted: true,
      columns: [
        { label: "Number", name: "number", cls: "c-num", area: "num", width: "104px", colCls: "col-num", get: function (r) { return esc(r.number); } },
        { label: "Role", name: "u_role", cls: "c-title", area: "title", get: function (r) { return esc(r.role); } },
        { label: "Company", name: "u_company", cls: "c-sub", area: "sub", width: "22%", colCls: "col-sub", get: function (r) { return esc(r.company); } },
        { label: "Start", name: "u_start", cls: "c-hide-card", width: "96px", colCls: "col-date", get: function (r) { return esc(r.start); } },
        { label: "End", name: "u_end", cls: "c-hide-card", width: "96px", colCls: "col-date", get: function (r) { return r.end ? esc(r.end) : '<span class="c-dim" aria-label="none">—</span>'; } },
        { label: "State", name: "state", area: "state", width: "164px", colCls: "col-state", get: function (r) { return stateHtml(r.state); } },
        { cardOnly: true, cls: "c-dates", area: "dates", get: function (r) { return r.end ? esc(r.start) + " – " + esc(r.end) : "Since " + esc(r.start); } }
      ]
    },
    {
      key: "projects", cls: "list--projects", rowId: "number", sorted: true, action: "preview",
      columns: [
        { label: "", hiddenLabel: "Preview", cls: "c-action", area: "action", width: "48px", get: function (r) {
          return '<button class="icon-btn preview-btn" type="button" tabindex="-1" aria-label="Preview ' + esc(r.name) + '" data-preview="' + esc(r.number) + '">' + icon("info") + "</button>";
        } },
        { label: "Number", name: "number", cls: "c-num", area: "num", width: "104px", colCls: "col-num", get: function (r) { return esc(r.number); } },
        { label: "Name", name: "u_name", cls: "c-title", area: "title", width: "164px", get: function (r) { return esc(r.name); } },
        { label: "Short description", name: "short_description", cls: "c-sub", area: "sub", get: function (r) { return esc(r.description); } },
        { label: "Stack", name: "u_stack", cls: "c-dim col-stack", width: "30%", colCls: "col-stack", get: function (r) { return esc(r.stack.join(", ")); } }
      ]
    },
    {
      key: "certifications", cls: "list--certifications", rowId: "name", action: "link",
      columns: [
        { label: "Name", name: "u_name", cls: "c-title", area: "title", get: function (r) { return '<a ' + ext(linkOf(r.link)) + ">" + esc(r.name) + newTab + "</a>"; } },
        { label: "Issuer", name: "u_issuer", cls: "c-sub", area: "sub", width: "22%", get: function (r) { return esc(r.issuer); } },
        { label: "Issued", name: "u_issued", cls: "c-hide-card", width: "104px", get: function (r) { return esc(r.issued); } },
        { label: "State", name: "state", area: "state", width: "120px", get: function (r) { return stateHtml(r.state); } },
        { cardOnly: true, cls: "c-dates", area: "dates", get: function (r) { return "Issued " + esc(r.issued); } }
      ]
    },
    {
      key: "offDuty", cls: "list--offduty", rowId: "key",
      columns: [
        { label: "Category", name: "u_category", cls: "c-sub", area: "sub", width: "28%", get: function (r) { return esc(r.category); } },
        { label: "Item", name: "u_item", cls: "c-title", area: "title", get: function (r) { return esc(r.item); } },
        { label: "State", name: "state", area: "state", width: "164px", colCls: "col-state", get: function (r) { return stateHtml(r.state); } }
      ]
    }
  ];

  function listHtml(def, n) {
    var data = R[def.key];
    var rows = data.rows;
    var cols = def.columns.filter(function (c) { return !c.cardOnly; });
    var colgroup = "<colgroup>" + cols.map(function (c) {
      return '<col class="' + (c.colCls || "") + '"' + (c.width ? ' style="width:' + c.width + '"' : "") + ">";
    }).join("") + "</colgroup>";
    var head = "<thead><tr>" + cols.map(function (c, i) {
      var sort = def.sorted && c.name === "number";
      return '<th scope="col" class="' + (c.colCls || "") + '"' +
        (c.name ? ' data-field-name="' + esc(c.name) + '"' : "") +
        (sort ? ' aria-sort="descending"' : "") + ">" +
        (c.label ? esc(c.label) : '<span class="vh">' + esc(c.hiddenLabel || "") + "</span>") +
        (sort ? '<svg class="icon sort-mark" aria-hidden="true"><use href="#i-sort"/></svg>' : "") +
        "</th>";
    }).join("") + "</tr></thead>";
    var body = "<tbody>" + rows.map(function (r, ri) {
      var id = r[def.rowId];
      var attrs = ' data-row="' + esc(id) + '"';
      var cls = "rv";
      if (def.action === "preview") { attrs += ' data-preview="' + esc(r.number) + '" aria-describedby="hint-preview"'; cls += " is-action"; }
      if (def.action === "link") { attrs += ' data-href="' + esc(linkOf(r.link)) + '"'; cls += " is-action"; }
      return '<tr class="' + cls + '" style="--i:' + (ri + 10) + '"' + attrs + ">" +
        def.columns.map(function (c) {
          return '<td class="' + (c.cls || "") + '"' + (c.area ? ' data-area="' + c.area + '"' : "") + (c.cardOnly ? ' aria-hidden="true"' : "") + ">" + c.get(r) + "</td>";
        }).join("") + "</tr>";
    }).join("") + "</tbody>";

    return '<div class="tabpanel" role="tabpanel" id="panel-' + def.key + '" aria-labelledby="tab-' + def.key + '"' + (n ? " hidden" : "") + ">" +
      '<div class="list-meta"><span>' + esc(data.filter) + "</span><span>1 to " + rows.length + " of " + rows.length + "</span></div>" +
      '<table class="list ' + def.cls + '"><caption class="vh">' + esc(data.label) + "</caption>" + colgroup + head + body + "</table>" +
      "</div>";
  }

  function renderRelated() {
    var tabs = LISTS.map(function (def, i) {
      var data = R[def.key];
      return '<button class="tab" type="button" role="tab" id="tab-' + def.key + '" aria-controls="panel-' + def.key + '"' +
        ' aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-key="' + def.key + '">' +
        esc(data.label) + '<span class="tab-count">(' + data.rows.length + ")</span></button>";
    }).join("");
    $("#related").innerHTML =
      '<h2 class="vh">Related lists</h2><div class="tabs" role="tablist" aria-label="Related lists">' + tabs + '<span class="tab-indicator" aria-hidden="true"></span></div>' +
      LISTS.map(listHtml).join("") +
      '<span class="vh" id="hint-preview">Press Enter to open the preview.</span>';
  }

  /* ---------- Activity ---------- */

  function formatLine(line) {
    var s = esc(line);
    s = s.replace(/^([^:]+):/, '<span class="entry-field">$1:</span>');
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/~~(.+?)~~/g, '<del>$1</del><span class="vh"> (previous value)</span>');
    s = s.replace(/\s*-&gt;\s*/g, " " + icon("arrow", "entry-arrow") + '<span class="vh">changed to</span> ');
    return s;
  }

  function renderActivity() {
    var items = R.activity.map(function (a, i) {
      return '<li class="entry rv" style="--i:' + (i + 3) + '">' +
        '<span class="entry-node" aria-hidden="true"></span>' +
        '<div class="entry-main">' +
          '<div class="entry-head"><span class="entry-actor">system</span>' +
          '<time class="entry-time" datetime="' + esc(a.when) + '">' + esc(a.when) + "</time></div>" +
          '<button class="entry-body" type="button" data-jump="' + i + '">' +
            '<span class="entry-text">' + formatLine(a.line) + "</span>" +
            icon("jump", "entry-jump") + '<span class="vh">. Show in the record.</span>' +
          "</button>" +
        "</div>" +
      "</li>";
    }).join("");
    $("#activity").innerHTML =
      '<div class="activity-head"><h2 class="activity-title" id="activity-title">Activity</h2>' +
      '<span class="activity-count">' + R.activity.length + " entries</span></div>" +
      '<ol class="journal">' + items + "</ol>";
  }

  /* Compact record bar: the form header that stays once the record's own actions scroll away. */
  function renderStuck() {
    $("#stuck").innerHTML =
      '<div class="stuck-in"><div class="stuck-main">' +
        '<span class="stuck-name">' + esc(R.person.name) + '</span>' +
        '<span class="stuck-num">' + esc(R.meta.number) + '</span>' +
        '<a class="btn btn--primary" href="' + esc(mailto) + '" tabindex="-1">Contact</a>' +
      "</div></div>";
  }

  function wireStuck() {
    var bar = $("#stuck");
    var actions = $(".ui-actions");
    if (!bar || !actions || !("IntersectionObserver" in window)) return;
    var shellH = $(".shell").offsetHeight || 48;
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      bar.classList.toggle("is-shown", !e.isIntersecting && e.boundingClientRect.top < shellH);
    }, { rootMargin: "-" + shellH + "px 0px 0px 0px" }).observe(actions);
  }

  function renderFooter() {
    $("#record-footer").innerHTML =
      "<span>Updated by " + esc(R.meta.updatedBy) + ' · <time datetime="' + updated.toISOString() + '">' + updatedStamp + "</time></span>" +
      "<span>Created " + esc(R.meta.created) + "</span>";
  }

  /* ---------- Tabs ---------- */

  var tabsReady = false;
  function syncTabOverflow() {
    var list = $(".tabs");
    if (!list) return;
    var over = list.scrollWidth > list.clientWidth + 1;
    list.classList.toggle("is-overflowing", over);
    list.classList.toggle("is-scrolled-end", over && list.scrollLeft + list.clientWidth >= list.scrollWidth - 2);
  }

  function revealTab(tab) {
    var list = tab.parentNode;
    var left = tab.offsetLeft, right = left + tab.offsetWidth;
    if (left < list.scrollLeft) list.scrollTo({ left: Math.max(0, left - 16), behavior: smooth() });
    else if (right > list.scrollLeft + list.clientWidth) list.scrollTo({ left: right - list.clientWidth + 16, behavior: smooth() });
  }

  function placeIndicator() {
    var list = $(".tabs");
    if (!list) return;
    var sel = $('.tab[aria-selected="true"]', list);
    var ind = $(".tab-indicator", list);
    if (!sel || !ind) return;
    var inset = parseFloat(getComputedStyle(sel).paddingLeft) || 12;
    ind.style.width = Math.max(0, sel.offsetWidth - inset * 2) + "px";
    ind.style.translate = (sel.offsetLeft + inset) + "px 0";
    syncTabOverflow();
    if (!tabsReady) {
      requestAnimationFrame(function () { ind.style.transition = ""; });
      tabsReady = true;
    }
  }

  function selectTab(key, opts) {
    opts = opts || {};
    var tabs = $$(".tab");
    var current = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0];
    var next = $("#tab-" + key);
    if (!next) return;
    if (current !== next) {
      var from = tabs.indexOf(current), to = tabs.indexOf(next);
      tabs.forEach(function (t) {
        var on = t === next;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        $("#" + t.getAttribute("aria-controls")).hidden = !on;
      });
      var panel = $("#panel-" + key);
      panel.classList.remove("enter-from-right", "enter-from-left");
      if (!reduceMotion.matches) {
        void panel.offsetWidth;
        panel.classList.add(to > from ? "enter-from-right" : "enter-from-left");
      }
      placeIndicator();
    }
    revealTab(next);
    if (opts.focus) next.focus({ preventScroll: true });
  }

  function wireTabs() {
    var list = $(".tabs");
    var ind = $(".tab-indicator", list);
    ind.style.transition = "none";
    list.addEventListener("click", function (e) {
      var t = e.target.closest(".tab");
      if (t) selectTab(t.dataset.key);
    });
    list.addEventListener("keydown", function (e) {
      var tabs = $$(".tab", list);
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var j = null;
      if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j === null) return;
      e.preventDefault();
      selectTab(tabs[j].dataset.key, { focus: true });
    });
    list.addEventListener("scroll", syncTabOverflow, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(placeIndicator).observe(list);
    window.addEventListener("resize", placeIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeIndicator);
    placeIndicator();
  }

  /* ---------- Rows ---------- */

  function focusRow(row) {
    if (!row) return;
    $$("tr[data-row]", row.parentNode).forEach(function (r) { r.tabIndex = r === row ? 0 : -1; });
    row.focus({ preventScroll: true });
  }

  function activateRow(row) {
    if (row.dataset.preview) openPreview(row.dataset.preview, row);
    else if (row.dataset.href) window.open(row.dataset.href, "_blank", "noopener");
  }

  function wireRows() {
    $$(".list tbody").forEach(function (tbody) {
      var rows = $$("tr", tbody);
      rows.forEach(function (r, i) { r.tabIndex = i === 0 ? 0 : -1; });
      tbody.addEventListener("focusin", function (e) {
        var row = e.target.closest("tr");
        if (row && e.target === row) rows.forEach(function (r) { r.tabIndex = r === row ? 0 : -1; });
      });
      tbody.addEventListener("keydown", function (e) {
        var row = e.target.closest("tr");
        if (!row || e.target !== row) return;
        var i = rows.indexOf(row), next = null;
        if (e.key === "ArrowDown") next = rows[i + 1];
        else if (e.key === "ArrowUp") next = rows[i - 1];
        else if (e.key === "Home") next = rows[0];
        else if (e.key === "End") next = rows[rows.length - 1];
        else if (e.key === "Enter" || e.key === " ") {
          if (row.classList.contains("is-action")) { e.preventDefault(); activateRow(row); }
          return;
        }
        if (next) { e.preventDefault(); focusRow(next); }
      });
      tbody.addEventListener("click", function (e) {
        var row = e.target.closest("tr.is-action");
        if (!row || e.target.closest("a")) return;
        activateRow(row);
      });
    });
  }

  /* ---------- Navigation helpers ---------- */

  function flash(el) {
    if (!el) return;
    var cls = reduceMotion.matches ? "is-marked" : "is-flashing";
    el.classList.remove("is-flashing", "is-marked");
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, 1700);
  }

  function goToList(key) {
    selectTab(key);
    $("#related").scrollIntoView({ behavior: smooth(), block: "start" });
    $("#tab-" + key).focus({ preventScroll: true });
  }

  function goToRow(key, rowId) {
    selectTab(key);
    var row = $("#panel-" + key + ' tr[data-row="' + rowId + '"]');
    if (!row) return goToList(key);
    row.scrollIntoView({ behavior: smooth(), block: "center" });
    focusRow(row);
    flash(row);
  }

  function goToField(id) {
    var dd = $("#field-" + id + " .field-value");
    if (!dd) return;
    dd.scrollIntoView({ behavior: smooth(), block: "center" });
    dd.focus({ preventScroll: true });
    flash(dd);
  }

  function goToActivity() {
    var a = $("#activity");
    a.scrollIntoView({ behavior: smooth(), block: "start" });
    var first = $(".entry-body", a);
    if (first) first.focus({ preventScroll: true });
  }

  function jumpTo(t) {
    if (!t) return;
    if (t.field) goToField(t.field);
    else if (t.list) goToRow(t.list, t.row);
  }

  function openExt(url) { window.open(url, "_blank", "noopener"); }

  /* ---------- Dialog helpers ---------- */

  function openDialog(d, onOpen) {
    if (d.open) return;
    d.showModal();
    void d.offsetWidth;
    d.classList.add("is-open");
    if (onOpen) onOpen();
  }

  function closeDialog(d, after) {
    if (!d.open) return;
    d.classList.remove("is-open");
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      d.close();
      if (after) after();
    }
    if (reduceMotion.matches) return finish();
    d.addEventListener("transitionend", function te(e) {
      if (e.target !== d) return;
      d.removeEventListener("transitionend", te);
      finish();
    });
    setTimeout(finish, 380);
  }

  function wireDialog(d, onClose) {
    d.addEventListener("cancel", function (e) { e.preventDefault(); onClose(); });
    d.addEventListener("click", function (e) {
      if (e.target === d) onClose();
      if (e.target.closest("[data-close]")) onClose();
    });
  }

  /* ---------- Record preview ---------- */

  var panel = $("#preview");
  var panelReturn = null;

  function shotHtml(p) {
    var s = p.shot;
    var img = '<picture><source type="image/webp" srcset="' + esc(s.webp) + '">' +
      '<img src="' + esc(s.png) + '" width="' + s.width + '" height="' + s.height + '" alt="Screenshot of ' + esc(p.name) + '" decoding="async"></picture>';
    var frame = ' style="aspect-ratio: ' + s.width + ' / ' + s.height + '"';
    if (!p.live) return '<figure class="shot"' + frame + '>' + img + '</figure>';
    return '<figure class="shot"' + frame + '><a class="shot-link" ' + ext(p.live) + ' aria-label="Open ' + esc(p.name) + ' live (opens in a new tab)">' +
      img + '<span class="shot-tag" aria-hidden="true">Live ' + icon('external') + '</span></a></figure>';
  }

  function openPreview(number, from) {
    var p = R.projects.rows.filter(function (x) { return x.number === number; })[0];
    if (!p) return;
    panelReturn = from || document.activeElement;
    var fields =
      '<div class="field field--chips" data-field-name="u_stack"><dt class="field-label">Stack</dt><dd class="field-value">' +
        '<span class="chips">' + p.stack.map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("") + "</span>" + lock + "</dd></div>" +
      (p.note ? '<div class="field" data-field-name="u_' + esc(p.note.label.toLowerCase()) + '"><dt class="field-label">' + esc(p.note.label) + '</dt><dd class="field-value"><span>' + esc(p.note.value) + "</span>" + lock + "</dd></div>" : "");
    var code = (p.code || []).map(function (c) {
      return '<a class="btn" ' + ext(c.url) + ">" + icon("code") + esc(c.label) + newTab + "</a>";
    }).join("");
    panel.innerHTML =
      '<div class="overlay-head">' +
        '<span class="record-table">Project</span><span class="record-number">' + esc(p.number) + "</span>" +
        '<button class="icon-btn push" type="button" data-close aria-label="Close preview">' + icon("close") + "</button>" +
      "</div>" +
      '<div class="panel-body">' +
        '<div><h2 class="panel-title" id="preview-title">' + esc(p.name) + '</h2><p class="panel-desc">' + esc(p.description) + "</p></div>" +
        shotHtml(p) +
        '<dl class="fields">' + fields + "</dl>" +
      "</div>" +
      '<div class="panel-foot">' + code +
        (p.live ? '<a class="btn btn--primary" ' + ext(p.live) + ">Live" + icon("external") + newTab + "</a>" : "") +
      "</div>";
    openDialog(panel, function () { var c = $("[data-close]", panel); if (c) c.focus(); });
    setHash(p.number.toLowerCase());
  }

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function projectFromHash(hash) {
    return R.projects.rows.filter(function (p) { return p.number.toLowerCase() === hash || slug(p.name) === hash; })[0];
  }
  function setHash(h) {
    try { history.replaceState(null, "", location.pathname + location.search + (h ? "#" + h : "")); } catch (e) {}
  }

  function closePreview() {
    setHash("");
    closeDialog(panel, function () {
      if (panelReturn && document.contains(panelReturn)) panelReturn.focus({ preventScroll: true });
    });
  }

  /* ---------- Copy + message bar ---------- */

  var toastEl = $("#toast"), toastTimer = 0;
  function toast(msg) {
    toastEl.innerHTML = icon("check") + "<span>" + esc(msg) + "</span>";
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2400);
  }

  function copy(text, msg, failMsg) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      ta.remove();
      toast(ok ? msg : failMsg || "Copy blocked by the browser");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(msg); }, fallback);
    } else {
      fallback();
    }
  }

  /* Contact opens the mail app and also copies the address, so webmail users are never left with nothing. */
  function copyAddress() { copy(R.links.email, R.links.email + " copied", R.links.email); }
  function contact() { copyAddress(); location.href = mailto; }
  function wireContact() {
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest('a[href^="mailto:"]')) copyAddress();
    });
  }

  function recordUrl() {
    var base = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : R.meta.url;
    return base + (panel.open && location.hash ? location.hash : "");
  }

  /* ---------- XML view ---------- */

  var xmlDialog = $("#xml");
  var xmlReturn = null;

  function xmlRows() {
    var rows = [["number", R.meta.number], ["u_name", R.person.name]];
    R.fields.forEach(function (f) { rows.push([f.name, f.list ? f.list.join(",") : f.value]); });
    rows.push(["state", R.person.state.toLowerCase()]);
    rows.push(["sys_id", R.meta.sysId]);
    rows.push(["sys_updated_by", R.meta.updatedBy]);
    rows.push(["sys_updated_on", updatedStamp]);
    return rows;
  }

  function showXml() {
    var t = R.meta.table;
    var rows = xmlRows();
    var plain = ['<?xml version="1.0" encoding="UTF-8"?>', '<unload unload_date="' + updatedStamp + '">', "  <" + t + ' action="INSERT_OR_UPDATE">']
      .concat(rows.map(function (r) { return "    <" + r[0] + ">" + esc(r[1]) + "</" + r[0] + ">"; }))
      .concat(["  </" + t + ">", "</unload>"]).join("\n");
    function tag(name, attrs) { return '<span class="x-tag">&lt;' + name + (attrs || "") + "&gt;</span>"; }
    function close(name) { return '<span class="x-tag">&lt;/' + name + "&gt;</span>"; }
    function attr(k, v) { return ' <span class="x-attr">' + k + '="' + esc(v) + '"</span>'; }
    var html = ['<span class="x-pi">&lt;?xml version="1.0" encoding="UTF-8"?&gt;</span>',
      tag("unload", attr("unload_date", updatedStamp)),
      "  " + tag(t, attr("action", "INSERT_OR_UPDATE"))]
      .concat(rows.map(function (r) { return "    " + tag(r[0]) + '<span class="x-val">' + esc(r[1]) + "</span>" + close(r[0]); }))
      .concat(["  " + close(t), close("unload")]).join("\n");

    xmlReturn = document.activeElement;
    xmlDialog.innerHTML =
      '<div class="overlay-head">' +
        '<h2 class="xml-title" id="xml-title">XML<span>' + esc(t) + " · " + esc(R.meta.number) + "</span></h2>" +
        '<button class="btn push" type="button" data-copy-xml>' + icon("copy") + "Copy</button>" +
        '<button class="icon-btn" type="button" data-close aria-label="Close XML">' + icon("close") + "</button>" +
      "</div>" +
      '<pre class="xml-code" tabindex="0"><code>' + html + "</code></pre>";
    $("[data-copy-xml]", xmlDialog).addEventListener("click", function () { copy(plain, "XML copied"); });
    openDialog(xmlDialog, function () { $("[data-close]", xmlDialog).focus(); });
  }

  function closeXml() {
    closeDialog(xmlDialog, function () {
      if (xmlReturn && document.contains(xmlReturn)) xmlReturn.focus({ preventScroll: true });
    });
  }

  /* ---------- Context menu ---------- */

  var menu = $("#context-menu");
  var menuTrigger = null;

  function renderMenu() {
    menu.innerHTML =
      '<button class="menu-item" type="button" role="menuitem" tabindex="-1" data-cmd="url">' + icon("link") + "Copy URL</button>" +
      '<button class="menu-item" type="button" role="menuitem" tabindex="-1" data-cmd="sysid">' + icon("hash") + "Copy sys_id</button>" +
      '<button class="menu-item" type="button" role="menuitem" tabindex="-1" data-cmd="email">' + icon("mail") + "Copy email</button>" +
      '<div class="menu-sep" role="separator"></div>' +
      '<button class="menu-item" type="button" role="menuitem" tabindex="-1" data-cmd="xml">' + icon("code") + "Show XML</button>";
  }

  function openMenu(x, y, trigger) {
    hideTip();
    menuTrigger = trigger || null;
    menu.hidden = false;
    var w = menu.offsetWidth, h = menu.offsetHeight;
    menu.style.left = Math.max(8, Math.min(x, window.innerWidth - w - 8)) + "px";
    menu.style.top = Math.max(8, Math.min(y, window.innerHeight - h - 8)) + "px";
    var more = $("#more-actions");
    if (more) more.setAttribute("aria-expanded", "true");
    $(".menu-item", menu).focus();
  }

  function closeMenu(restore) {
    if (menu.hidden) return;
    menu.hidden = true;
    var more = $("#more-actions");
    if (more) more.setAttribute("aria-expanded", "false");
    if (restore && menuTrigger) menuTrigger.focus({ preventScroll: true });
    menuTrigger = null;
  }

  function runMenu(cmd) {
    var trigger = menuTrigger;
    closeMenu(false);
    if (cmd === "url") copy(recordUrl(), "URL copied");
    else if (cmd === "sysid") copy(R.meta.sysId, "sys_id copied");
    else if (cmd === "email") copy(R.links.email, R.links.email + " copied");
    else if (cmd === "xml") { if (trigger) trigger.focus({ preventScroll: true }); showXml(); return; }
    if (trigger) trigger.focus({ preventScroll: true });
  }

  function wireMenu() {
    renderMenu();
    var head = $("#record-head");
    head.addEventListener("contextmenu", function (e) {
      if (e.target.closest("a")) return;
      e.preventDefault();
      openMenu(e.clientX, e.clientY, $("#more-actions"));
    });
    $("#more-actions").addEventListener("click", function (e) {
      if (!menu.hidden) return closeMenu(true);
      var r = e.currentTarget.getBoundingClientRect();
      openMenu(r.left, r.bottom + 6, e.currentTarget);
    });
    menu.addEventListener("click", function (e) {
      var item = e.target.closest("[data-cmd]");
      if (item) runMenu(item.dataset.cmd);
    });
    menu.addEventListener("keydown", function (e) {
      var items = $$(".menu-item", menu);
      var i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
      else if (e.key === "Escape") { e.preventDefault(); closeMenu(true); }
      else if (e.key === "Tab") { closeMenu(false); }
    });
    document.addEventListener("pointerdown", function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !e.target.closest("#more-actions")) closeMenu(false);
    });
    window.addEventListener("resize", function () { closeMenu(false); });
    window.addEventListener("scroll", function () { closeMenu(false); }, { passive: true });
  }

  /* ---------- Field-name tooltip ---------- */

  var tip = $("#tooltip"), tipTimer = 0, tipFor = null;

  function showTip(el) {
    var anchor = $(".field-label", el) || el;
    tip.textContent = el.dataset.fieldName;
    tip.hidden = false;
    var r = anchor.getBoundingClientRect();
    var w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(r.left - 4, window.innerWidth - w - 8)) + "px";
    tip.style.top = Math.max(8, r.top - h - 9) + "px";
    requestAnimationFrame(function () { tip.classList.add("is-visible"); });
  }

  function hideTip() {
    clearTimeout(tipTimer);
    tipFor = null;
    tip.classList.remove("is-visible");
    tip.hidden = true;
  }

  function wireTooltip() {
    document.addEventListener("pointerover", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      var el = e.target.closest("[data-field-name]");
      if (el === tipFor) return;
      hideTip();
      if (!el || !menu.hidden) return;
      tipFor = el;
      tipTimer = setTimeout(function () { showTip(el); }, 420);
    });
    window.addEventListener("scroll", hideTip, { passive: true });
    document.addEventListener("pointerdown", hideTip);
  }

  /* ---------- Theme ---------- */

  var themeBtn = $("#theme-toggle");

  function effectiveTheme() {
    return root.dataset.theme || (darkQuery.matches ? "dark" : "light");
  }

  function syncThemeButton() {
    themeBtn.setAttribute("aria-label", effectiveTheme() === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  function toggleTheme() {
    var next = effectiveTheme() === "dark" ? "light" : "dark";
    function apply() {
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncThemeButton();
    }
    if (document.startViewTransition && !reduceMotion.matches) document.startViewTransition(apply);
    else apply();
  }

  /* ---------- Command palette ---------- */

  var palette = $("#palette");
  var pInput = $("#palette-input");
  var pList = $("#palette-list");
  var pActive = 0, pResults = [], pReturn = null;

  function buildCommands() {
    var actions = [
      { group: "Actions", label: "Contact", hint: R.links.email, icon: "mail", keywords: ["contact", "email", "mail", "hire", "message", "cv"], run: contact },
      { group: "Actions", label: "Open LinkedIn", hint: "linkedin.com", icon: "external", keywords: ["linkedin", "in"], run: function () { openExt(R.links.linkedin); } },
      { group: "Actions", label: "Open GitHub", hint: "github.com", icon: "external", keywords: ["github", "git", "code", "repos"], run: function () { openExt(R.links.github); } },
      { group: "Actions", label: "Copy email address", hint: "Clipboard", icon: "copy", keywords: ["copy email", "email"], run: function () { copy(R.links.email, R.links.email + " copied"); } },
      { group: "Actions", label: "Switch theme", hint: "Light / dark", icon: "contrast", keywords: ["theme", "dark", "light", "mode"], run: toggleTheme }
    ];
    var lists = LISTS.map(function (def) {
      var data = R[def.key];
      return {
        group: "Jump to", label: data.label, hint: data.rows.length + (data.rows.length === 1 ? " row" : " rows"), icon: "list",
        keywords: [def.key.toLowerCase(), data.label.toLowerCase()].concat(def.key === "offDuty" ? ["hobbies", "off duty"] : []),
        run: function () { goToList(def.key); }
      };
    }).concat([
      { group: "Jump to", label: "Activity", hint: "Journal", icon: "pulse", keywords: ["activity", "journal", "history", "timeline"], run: goToActivity },
      { group: "Jump to", label: "Record", hint: R.meta.number, icon: "folder", keywords: ["record", "top", "profile", "fields", R.meta.number.toLowerCase()], run: function () {
        window.scrollTo({ top: 0, behavior: smooth() });
        $("#record-name").setAttribute("tabindex", "-1");
        $("#record-name").focus({ preventScroll: true });
      } }
    ]);
    var projects = R.projects.rows.map(function (p) {
      return {
        group: "Records", label: p.name, hint: p.number, icon: "folder",
        keywords: [p.name.toLowerCase(), p.number.toLowerCase(), "project"].concat(p.stack.map(function (x) { return x.toLowerCase(); })),
        run: function () { openPreview(p.number, null); }
      };
    });
    /* Search-only: the record's own contents, so typing a value finds where it lives. */
    var fields = R.fields.map(function (f) {
      var value = f.list ? f.list.join(", ") : f.value;
      return {
        group: "Fields", label: f.label, hint: value, icon: "lock", hidden: true,
        keywords: [f.label.toLowerCase(), f.name, String(value).toLowerCase()].concat(f.list ? f.list.map(function (x) { return x.toLowerCase(); }) : []),
        run: function () { goToField(f.id); }
      };
    });
    var rows = R.experience.rows.map(function (r) {
      return {
        group: "Experience", label: r.role, hint: r.number, icon: "list", hidden: true,
        keywords: [r.role.toLowerCase(), r.company.toLowerCase(), r.number.toLowerCase(), "experience", "job"],
        run: function () { goToRow("experience", r.number); }
      };
    }).concat(R.certifications.rows.map(function (r) {
      return {
        group: "Certifications", label: r.name, hint: r.issued, icon: "badge", hidden: true,
        keywords: [r.name.toLowerCase(), "csa", "certification", "credly", r.issuer.toLowerCase()],
        run: function () { goToRow("certifications", r.name); }
      };
    })).concat(R.offDuty.rows.map(function (r) {
      return {
        group: "Off-duty", label: r.item, hint: r.category, icon: "pulse", hidden: true,
        keywords: [r.key, r.item.toLowerCase(), r.category.toLowerCase()],
        run: function () { goToRow("offDuty", r.key); }
      };
    }));
    var system = [
      { group: "System", label: "Show XML", hint: R.meta.table, icon: "code", hidden: true, keywords: ["xml", "show xml", "export", "unload"], run: showXml },
      { group: "System", label: "Copy sys_id", hint: "32 hex", icon: "hash", hidden: true, keywords: ["sys_id", "sysid", "sys id"], run: function () { copy(R.meta.sysId, "sys_id copied"); } },
      { group: "System", label: "Copy URL", hint: "Clipboard", icon: "link", hidden: true, keywords: ["url", "copy url", "share", "link"], run: function () { copy(recordUrl(), "URL copied"); } }
    ];
    return actions.concat(lists, projects, fields, rows, system);
  }

  var COMMANDS = [];

  function subseq(q, h) {
    var i = 0;
    for (var j = 0; j < h.length && i < q.length; j++) if (h[j] === q[i]) i++;
    return i === q.length;
  }

  function score(cmd, q) {
    var best = -1;
    [cmd.label.toLowerCase()].concat(cmd.keywords).forEach(function (h) {
      if (h === q) best = Math.max(best, 100);
      else if (h.indexOf(q) === 0) best = Math.max(best, 80);
      else if (h.split(/[\s/._()-]+/).some(function (w) { return w.indexOf(q) === 0; })) best = Math.max(best, 60);
      else if (h.indexOf(q) > -1) best = Math.max(best, 40);
    });
    /* Fuzzy matching only on the command's own label: field values are long enough to match anything. */
    if (best < 0 && q.length > 2 && subseq(q, cmd.label.toLowerCase())) best = 10;
    return best;
  }

  function renderPalette() {
    var q = pInput.value.trim().toLowerCase();
    var html = "";
    if (!q) {
      pResults = COMMANDS.filter(function (c) { return !c.hidden; });
      var group = "";
      pResults.forEach(function (c, i) {
        if (c.group !== group) { group = c.group; html += '<div class="palette-group" role="presentation">' + esc(group) + "</div>"; }
        html += itemHtml(c, i);
      });
    } else {
      pResults = COMMANDS.map(function (c) { return { c: c, s: score(c, q) }; })
        .filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .map(function (x) { return x.c; });
      html = pResults.map(itemHtml).join("");
      if (!pResults.length) {
        pResults = COMMANDS.filter(function (c) { return c.run === contact || c.label === "Open LinkedIn"; });
        html = '<div class="palette-empty">No records to display</div><div class="palette-group" role="presentation">Try</div>' + pResults.map(itemHtml).join("");
      }
    }
    pList.innerHTML = html;
    pActive = 0;
    syncActive();
  }

  function itemHtml(c, i) {
    return '<div class="palette-item" role="option" id="cmd-' + i + '" data-index="' + i + '" aria-selected="false">' +
      icon(c.icon) + '<span class="palette-label">' + esc(c.label) + "</span>" +
      (c.hint ? '<span class="palette-hint">' + esc(c.hint) + "</span>" : "") + "</div>";
  }

  function syncActive() {
    var items = $$(".palette-item", pList);
    items.forEach(function (el, i) { el.setAttribute("aria-selected", i === pActive); });
    var cur = items[pActive];
    if (cur) {
      pInput.setAttribute("aria-activedescendant", cur.id);
      cur.scrollIntoView({ block: "nearest" });
    } else {
      pInput.removeAttribute("aria-activedescendant");
    }
  }

  function openPalette() {
    if (palette.open) return;
    closeMenu(false);
    hideTip();
    pReturn = document.activeElement;
    pInput.value = "";
    renderPalette();
    openDialog(palette, function () { pInput.focus(); });
  }

  function closePalette(cmd) {
    closeDialog(palette, function () {
      if (cmd) cmd.run();
      else if (pReturn && document.contains(pReturn)) pReturn.focus({ preventScroll: true });
    });
  }

  function runActive() {
    var cmd = pResults[pActive];
    if (cmd) closePalette(cmd);
  }

  function wirePalette() {
    COMMANDS = buildCommands();
    pInput.addEventListener("input", renderPalette);
    pInput.addEventListener("keydown", function (e) {
      var n = pResults.length;
      if (e.key === "ArrowDown") { e.preventDefault(); if (n) { pActive = (pActive + 1) % n; syncActive(); } }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (n) { pActive = (pActive - 1 + n) % n; syncActive(); } }
      else if (e.key === "Home" && e.ctrlKey) { e.preventDefault(); pActive = 0; syncActive(); }
      else if (e.key === "End" && e.ctrlKey) { e.preventDefault(); pActive = Math.max(0, n - 1); syncActive(); }
      else if (e.key === "Enter") { e.preventDefault(); runActive(); }
    });
    pList.addEventListener("pointermove", function (e) {
      var item = e.target.closest(".palette-item");
      if (!item) return;
      var i = +item.dataset.index;
      if (i !== pActive) { pActive = i; syncActive(); }
    });
    pList.addEventListener("click", function (e) {
      var item = e.target.closest(".palette-item");
      if (!item) return;
      pActive = +item.dataset.index;
      runActive();
    });
    wireDialog(palette, function () { closePalette(null); });
    $$("[data-open-palette]").forEach(function (b) { b.addEventListener("click", openPalette); });
    $$("[data-kbd]").forEach(function (k) { k.textContent = isMac ? "⌘K" : "Ctrl K"; });

    document.addEventListener("keydown", function (e) {
      var k = (e.key || "").toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === "k") {
        e.preventDefault();
        if (palette.open) closePalette(null); else openPalette();
        return;
      }
      if (k === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var t = e.target;
        var typing = t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName));
        if (!typing && !document.querySelector("dialog[open]")) { e.preventDefault(); openPalette(); }
      }
      if (e.key === "Escape") hideTip();
    });
  }

  /* ---------- Opening ---------- */

  function openRecord() {
    if (!root.classList.contains("is-opening")) return;
    var t0 = performance.now();
    var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 300); })]).then(function () {
      var wait = Math.max(0, 280 - (performance.now() - t0));
      setTimeout(function () { root.classList.remove("is-opening"); }, wait);
    });
  }

  /* ---------- Boot ---------- */

  function boot() {
    try {
      renderRecord();
      renderRelated();
      renderActivity();
      renderFooter();
      renderStuck();
      wireStuck();
      wireContact();
      wireTabs();
      wireRows();
      wireMenu();
      wireTooltip();
      wirePalette();
      wireDialog(panel, closePreview);
      wireDialog(xmlDialog, closeXml);

      $("#activity").addEventListener("click", function (e) {
        var b = e.target.closest("[data-jump]");
        if (b) jumpTo(R.activity[+b.dataset.jump].target);
      });
      $("#related").addEventListener("click", function (e) {
        var b = e.target.closest(".preview-btn");
        if (b) { e.stopPropagation(); openPreview(b.dataset.preview, b.closest("tr")); }
      });

      themeBtn.addEventListener("click", toggleTheme);
      syncThemeButton();
      if (darkQuery.addEventListener) darkQuery.addEventListener("change", syncThemeButton);

      var hash = decodeURIComponent(location.hash.slice(1)).toLowerCase();
      var match = LISTS.filter(function (d) { return d.key.toLowerCase() === hash || R[d.key].label.toLowerCase() === hash; })[0];
      if (match) selectTab(match.key);
      var project = projectFromHash(hash);
      if (project) {
        selectTab("projects");
        setTimeout(function () { openPreview(project.number, $('#panel-projects tr[data-row="' + project.number + '"]')); }, 320);
      }

      openRecord();
    } catch (err) {
      root.classList.remove("is-opening");
      throw err;
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
