/* Shared shell + shadcn-like behaviour for the UI mock. Plain JS, no build. */
(function () {
  "use strict";

  /* ---------- icons (lucide-style paths) ---------- */
  var P = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    map: '<path d="M14.1 6 9.9 4 3 7v13l6.9-3 4.2 2L21 16V3z"/><path d="M9.9 4v13M14.1 6v13"/>',
    lamp: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    remote: '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/>',
    zones: '<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    budget: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    reports: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    audit: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    lots: '<path d="m7.5 4.3 9 5.2"/><path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    sort: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"/><path d="M12 9v4M12 17h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    locate: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
    power: '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    chevronR: '<path d="m9 18 6-6-6-6"/>',
    chevronL: '<path d="m15 18-6-6 6-6"/>',
    chevronD: '<path d="m6 9 6 6 6-6"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    trendUp: '<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    trendDown: '<path d="M22 17l-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
    lightbulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    wifiOff: '<path d="m2 2 20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.8M19 13a10 10 0 0 0-2-1.6M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 11 5M12 20h.01"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    split: '<path d="M16 3h5v5M8 3H3v5M21 3l-7 7M3 3l7 7M16 21h5v-5M8 21H3v-5M21 21l-7-7M3 21l7-7"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }

  /* ---------- small builders used by pages.js ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var H = {
    icon: icon, esc: esc,
    btn: function (label, o) {
      o = o || {};
      return '<button type="button" class="btn ' + (o.v ? "btn-" + o.v : "") + " " + (o.size ? "btn-" + o.size : "") + " " + (o.cls || "") + '"' +
        (o.attrs ? " " + o.attrs : "") + (o.tip ? ' data-tip="' + esc(o.tip) + '" aria-label="' + esc(o.tip) + '"' : "") + ">" +
        (o.icon ? icon(o.icon) : "") + (label ? "<span>" + label + "</span>" : "") + "</button>";
    },
    iconBtn: function (name, tip, attrs) {
      return '<button type="button" class="btn btn-outline btn-icon btn-sm" data-tip="' + esc(tip) + '" aria-label="' + esc(tip) + '"' + (attrs ? " " + attrs : "") + ">" + icon(name) + "</button>";
    },
    card: function (title, desc, body, o) {
      o = o || {};
      return '<section class="card ' + (o.cls || "") + '">' +
        (title ? '<div class="card-header"><div><h3 class="card-title">' + title + (o.chg || "") + "</h3>" + (desc ? '<p class="card-description">' + desc + "</p>" : "") + "</div>" + (o.actions ? '<div class="row">' + o.actions + "</div>" : "") + "</div>" : "") +
        '<div class="card-content">' + body + "</div></section>";
    },
    field: function (label, control) { return '<label class="field"><span class="label">' + label + "</span>" + control + "</label>"; },
    select: function (opts, o) {
      o = o || {};
      return '<select class="select ' + (o.cls || "") + '"' + (o.aria ? ' aria-label="' + esc(o.aria) + '"' : "") + ">" + opts.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("") + "</select>";
    },
    input: function (ph, o) {
      o = o || {};
      var i = '<input class="input ' + (o.cls || "") + '" type="' + (o.type || "text") + '" placeholder="' + esc(ph || "") + '"' + (o.value != null ? ' value="' + esc(o.value) + '"' : "") + (o.aria ? ' aria-label="' + esc(o.aria) + '"' : "") + ">";
      return o.search ? '<div class="input-group">' + icon("search") + i + "</div>" : i;
    },
    search: function (ph) { return H.input(ph, { search: true, aria: ph }); },
    status: function (s) {
      if (s === "online") return '<span class="badge badge-outline"><span class="dot"></span>ออนไลน์</span>';
      if (s === "offline") return '<span class="badge badge-dashed"><span class="dot-ring"></span>ออฟไลน์</span>';
      if (s === "fault") return '<span class="badge">' + icon("alert", "icon-sm") + "ขัดข้อง</span>";
      if (s === "on") return '<span class="badge badge-secondary">' + icon("lightbulb", "icon-sm") + "เปิด</span>";
      if (s === "off") return '<span class="badge badge-outline">ปิด</span>';
      return '<span class="badge badge-secondary">' + esc(s) + "</span>";
    },
    resultBadge: function (s) {
      if (/ล้มเหลว/.test(s)) return '<span class="badge">' + icon("x", "icon-sm") + esc(s) + "</span>";
      if (/รอ/.test(s)) return '<span class="badge badge-dashed">' + icon("clock", "icon-sm") + esc(s) + "</span>";
      if (/ปิดใช้งาน/.test(s)) return '<span class="badge badge-dashed">' + esc(s) + "</span>";
      return '<span class="badge badge-outline">' + icon("check", "icon-sm") + esc(s) + "</span>";
    },
    chg: function (kind, text) {
      var map = { add: ["chg-add", "เพิ่ม"], move: ["chg-move", "ย้าย"], merge: ["chg-merge", "รวม"], cut: ["chg-cut", "ตัด"], keep: ["", "คงไว้"] };
      var m = map[kind] || ["", kind];
      return ' <span class="chg ' + m[0] + '" title="' + esc(text || "") + '">' + m[1] + "</span>";
    },
    /* table: cols = [{key,label,sort?,num?,render?}] */
    table: function (cols, rows, o) {
      o = o || {};
      var id = o.id || "t" + Math.random().toString(36).slice(2, 8);
      var head = cols.map(function (c) {
        var lab = c.sort ? '<button type="button" class="sort-btn" data-sort="' + c.key + '">' + c.label + icon("sort", "icon-sm") + "</button>" : c.label;
        return "<th" + (c.num ? ' class="num"' : "") + ' scope="col" data-col="' + c.key + '"' + (c.hide ? " hidden" : "") + ">" + lab + "</th>";
      }).join("");
      var sortable = cols.filter(function (c) { return c.sort; });
      var bar = sortable.length ? '<div class="table-sortbar row" style="margin-bottom:8px;flex-wrap:nowrap"><span class="small muted" style="flex:none">เรียงตาม</span><select class="select input-sm" data-sort-select="' + id + '" aria-label="เรียงตาม"><option value="">ค่าเริ่มต้น</option>' +
        sortable.map(function (c) { var l = plain(c.label); return '<option value="' + c.key + ':1">' + l + ' ↑</option><option value="' + c.key + ':-1">' + l + " ↓</option>"; }).join("") + "</select></div>" : "";
      var html = bar + '<div class="table-wrap"><table class="table stackable" data-table="' + id + '"><thead><tr>' + head + "</tr></thead><tbody></tbody></table></div>";
      if (o.pager) html += '<div class="table-footer"><span class="muted small" data-pager-info="' + id + '"></span><div class="pagination" data-pager="' + id + '"></div></div>';
      TABLES[id] = { cols: cols, rows: rows.slice(), all: rows.slice(), page: 0, size: o.pageSize || 0, sortKey: null, dir: 1 };
      return html;
    },
    rowMenu: function () {
      return '<div class="dropdown">' + '<button type="button" class="btn btn-ghost btn-icon btn-sm" data-dropdown aria-label="การทำงานของแถว" aria-haspopup="menu" aria-expanded="false">' + icon("more") + "</button>" +
        '<div class="menu" role="menu" hidden><div class="menu-label">การทำงาน</div><button class="menu-item" role="menuitem">' + icon("eye") + "ดูรายละเอียด</button>" +
        '<button class="menu-item" role="menuitem">' + icon("map") + "ดูบนแผนที่</button>" + '<button class="menu-item" role="menuitem">' + icon("power") + "สั่งเปิด/ปิด</button></div></div>";
    },
    stat: function (label, value, sub, ic) {
      return '<div class="card"><div class="card-content"><div class="stat-label"><span>' + label + "</span>" + (ic ? icon(ic) : "") + '</div><div class="stat-value">' + value + "</div>" + (sub ? '<div class="stat-sub">' + sub + "</div>" : "") + "</div></div>";
    },
    tabs: function (items, o) {
      o = o || {};
      var gid = "g" + Math.random().toString(36).slice(2, 7);
      var list = '<div class="tabs-list" role="tablist"' + (o.aria ? ' aria-label="' + esc(o.aria) + '"' : "") + ">" + items.map(function (it, i) {
        return '<button type="button" class="tabs-trigger" role="tab" id="' + gid + "-t" + i + '" aria-controls="' + gid + "-p" + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-tab="' + gid + '">' + it.label + "</button>";
      }).join("") + "</div>";
      var panels = items.map(function (it, i) {
        return '<div class="tab-panel" role="tabpanel" id="' + gid + "-p" + i + '" aria-labelledby="' + gid + "-t" + i + '"' + (i ? " hidden" : "") + ">" + (it.body || "") + "</div>";
      }).join("");
      return o.split ? { list: list, panels: panels } : list + '<div style="margin-top:16px">' + panels + "</div>";
    },
    toggleGroup: function (labels, active) {
      return '<div class="toggle-group" role="group">' + labels.map(function (l, i) { return '<button type="button" aria-pressed="' + (i === (active || 0)) + '" data-toggle-item>' + l + "</button>"; }).join("") + "</div>";
    },
    /* simple SVG charts */
    lineChart: function (values, o) {
      o = o || {};
      var narrow = window.innerWidth < 640, w = narrow ? 360 : 600, h = Math.round((o.h || 180) * (narrow ? 0.85 : 1)), pad = 24, max = Math.max.apply(null, values) * 1.1 || 1;
      var every = (o.every || 1) * (narrow && (o.labels || []).length > 8 ? 2 : 1);
      var step = (w - pad * 2) / (values.length - 1);
      var pts = values.map(function (v, i) { return [pad + i * step, h - pad - (v / max) * (h - pad * 2)]; });
      var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
      var area = d + " L" + pts[pts.length - 1][0] + " " + (h - pad) + " L" + pad + " " + (h - pad) + " Z";
      var grid = [0, 0.5, 1].map(function (f) { var y = pad + f * (h - pad * 2); return '<line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + y + '" y2="' + y + '" stroke="var(--border)"/>'; }).join("");
      var labels = (o.labels || []).map(function (l, i) { return i % every ? "" : '<text x="' + (pad + i * step) + '" y="' + (h - 6) + '" font-size="11" text-anchor="middle" fill="var(--muted-foreground)">' + l + "</text>"; }).join("");
      return '<svg viewBox="0 0 ' + w + " " + h + '" width="100%" role="img" aria-label="' + esc(o.aria || "กราฟ") + '">' + grid +
        '<path d="' + area + '" fill="var(--chart-1)" opacity=".08"/><path d="' + d + '" fill="none" stroke="var(--chart-1)" stroke-width="2"/>' + labels + "</svg>";
    },
    /* several series on one axis; B&W: told apart by weight + dash, never by colour alone */
    multiLine: function (series, labels, o) {
      o = o || {};
      var narrow = window.innerWidth < 640, w = narrow ? 360 : 600, h = Math.round((o.h || 220) * (narrow ? 0.9 : 1)), pad = 30, max = 0;
      series.forEach(function (s) { s.values.forEach(function (v) { max = Math.max(max, v); }); });
      max *= 1.1;
      var step = (w - pad * 2) / (labels.length - 1);
      var X = function (i) { return pad + i * step; }, Y = function (v) { return h - pad - (v / max) * (h - pad * 2); };
      var grid = [0, 0.5, 1].map(function (f) { var y = pad + f * (h - pad * 2); return '<line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + y + '" y2="' + y + '" stroke="var(--border)"/><text x="' + (pad - 4) + '" y="' + (y + 4) + '" font-size="10" text-anchor="end" fill="var(--muted-foreground)">' + (f === 1 ? "0" : (max * (1 - f) / 1000).toFixed(1) + "k") + '</text>'; }).join("");
      var lines = series.map(function (s) {
        var n = s.partialLast ? s.values.length - 1 : s.values.length;
        var d = s.values.slice(0, n).map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); }).join(" ");
        var st = ' fill="none" stroke="' + s.stroke + '" stroke-width="' + s.width + '"' + (s.dash ? ' stroke-dasharray="' + s.dash + '"' : "");
        var tail = s.partialLast ? '<path d="M' + X(n - 1).toFixed(1) + " " + Y(s.values[n - 1]).toFixed(1) + " L" + X(n).toFixed(1) + " " + Y(s.values[n]).toFixed(1) + '" fill="none" stroke="' + s.stroke + '" stroke-width="1.5" stroke-dasharray="2 3"/>' : "";
        var dots = s.values.map(function (v, i) { return '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="' + (s.width > 2 ? 3 : 2.2) + '" fill="' + (s.partialLast && i === n ? "var(--background)" : s.stroke) + '" stroke="' + s.stroke + '"><title>' + esc(s.name + " " + labels[i] + ": " + v.toLocaleString() + " kWh" + (s.partialLast && i === n ? " (ยังไม่ครบเดือน)" : "")) + "</title></circle>"; }).join("");
        return '<path d="' + d + '"' + st + "/>" + tail + dots;
      }).join("");
      var lab = labels.map(function (l, i) { return narrow && i % 2 ? "" : '<text x="' + X(i) + '" y="' + (h - 8) + '" font-size="11" text-anchor="middle" fill="var(--muted-foreground)">' + esc(l) + "</text>"; }).join("");
      var legend = '<div class="row small" style="gap:16px;margin-top:8px">' + series.map(function (s) { return '<span class="row" style="gap:6px"><svg width="24" height="8" aria-hidden="true"><line x1="0" x2="24" y1="4" y2="4" stroke="' + s.stroke + '" stroke-width="' + s.width + '"' + (s.dash ? ' stroke-dasharray="' + s.dash + '"' : "") + "/></svg>" + esc(s.name) + "</span>"; }).join("") + (series.some(function (s) { return s.partialLast; }) ? '<span class="row muted" style="gap:6px"><svg width="24" height="8" aria-hidden="true"><line x1="0" x2="24" y1="4" y2="4" stroke="var(--foreground)" stroke-width="1.5" stroke-dasharray="2 3"/></svg>ยังไม่ครบเดือน</span>' : "") + "</div>";
      return '<svg viewBox="0 0 ' + w + " " + h + '" width="100%" role="img" aria-label="' + esc(o.aria || "กราฟเทียบหลายชุด") + '">' + grid + lines + lab + "</svg>" + legend;
    },
    barChart: function (rows, o) {
      o = o || {};
      var narrow = window.innerWidth < 640, w = narrow ? 360 : 600, h = Math.round((o.h || 200) * (narrow ? 0.9 : 1)), pad = 26, max = 0;
      rows.forEach(function (r) { max = Math.max(max, r.a || 0, r.b || 0); });
      max *= 1.1;
      var bw = (w - pad * 2) / rows.length;
      var bars = rows.map(function (r, i) {
        var x = pad + i * bw, inner = bw * (o.pair ? 0.36 : 0.6);
        var s = "";
        var hA = (r.a / max) * (h - pad * 2);
        s += '<rect x="' + (x + bw * 0.12) + '" y="' + (h - pad - hA) + '" width="' + inner + '" height="' + hA + '" rx="3" fill="var(--chart-1)"><title>' + esc(r.label + ": " + r.a) + "</title></rect>";
        if (o.pair) { var hB = (r.b / max) * (h - pad * 2); s += '<rect x="' + (x + bw * 0.12 + inner + 2) + '" y="' + (h - pad - hB) + '" width="' + inner + '" height="' + hB + '" rx="3" fill="var(--chart-3)"><title>' + esc(r.label + ": " + r.b) + "</title></rect>"; }
        if (!narrow || rows.length <= 8 || i % 2 === 0) s += '<text x="' + (x + bw / 2) + '" y="' + (h - 8) + '" font-size="11" text-anchor="middle" fill="var(--muted-foreground)">' + esc(r.label) + "</text>";
        return s;
      }).join("");
      return '<svg viewBox="0 0 ' + w + " " + h + '" width="100%" role="img" aria-label="' + esc(o.aria || "กราฟแท่ง") + '"><line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + (h - pad) + '" y2="' + (h - pad) + '" stroke="var(--border)"/>' + bars + "</svg>";
    },
    barList: function (rows, unit) {
      var max = Math.max.apply(null, rows.map(function (r) { return r.v; })) || 1;
      return '<div class="list">' + rows.map(function (r) {
        return '<div class="bar-row"><span class="muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.label) + '</span><div class="progress"><i style="width:' + (r.v / max * 100).toFixed(0) + '%"></i></div><span class="tabular" style="text-align:right">' + r.v + " " + unit + "</span></div>";
      }).join("") + "</div>";
    },
    map: function (o) {
      o = o || {};
      var ds = window.MOCK.devices;
      var roads = '<path d="M0 55 C 30 50, 60 62, 100 50" stroke="var(--background)" stroke-width="3" fill="none"/><path d="M38 0 C 40 30, 34 70, 44 100" stroke="var(--background)" stroke-width="2.4" fill="none"/><path d="M70 0 L 66 100" stroke="var(--background)" stroke-width="1.6" fill="none"/><path d="M0 22 L100 30" stroke="var(--background)" stroke-width="1.4" fill="none"/>' +
        '<rect x="8" y="62" width="22" height="26" rx="2" fill="var(--border)" opacity=".5"/><rect x="74" y="8" width="18" height="14" rx="2" fill="var(--border)" opacity=".5"/>';
      var pins = ds.map(function (d) {
        var cls = (d.state === "offline" ? "offline" : d.state === "fault" ? "fault" : d.on ? "" : "off") + (d.kind === "cabinet" ? " cabinet" : "") + (d.real ? " real" : "");
        return '<button type="button" class="map-pin ' + cls + '" style="left:' + d.x.toFixed(2) + "%;top:" + d.y.toFixed(2) + '%" data-tip="' + d.id + " · " + d.zone + '" aria-label="' + d.id + (d.kind === "cabinet" ? " ตู้ควบคุม" : "") + (d.real ? " โคมจริง" : "") + '" data-pin="' + d.id + '"></button>';
      }).join("");
      return '<div class="map" style="--h:' + (o.h || 360) + 'px">' +
        (o.tools === false ? "" : '<div class="map-tools">' + H.iconBtn("locate", "จัดให้เห็นทุกดวง") + H.iconBtn("maximize", "เต็มจอ") + H.iconBtn("layers", "ตั้งค่าการแสดงผล") + "</div>") +
        '<div class="map-error" role="alert"><div class="alert">' + icon("alert") + '<div class="alert-title">โหลดแผนที่ไม่ได้</div><div class="alert-desc">key ของผู้ให้บริการแผนที่ไม่ถูกต้องหรือหมดอายุ ระบบไม่สลับไปแผนที่อื่น ติดต่อผู้ดูแลระบบ · ยังดูรายการโคมได้ในแท็บ "รายการ"</div></div></div>' +
        '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + roads + "</svg>" + '<div role="group" aria-label="ตำแหน่งโคม">' + pins + "</div>" +
        '<div class="map-legend"><span><svg width="10" height="10"><circle cx="5" cy="5" r="4" fill="var(--foreground)"/></svg>เปิดอยู่</span><span><svg width="10" height="10"><circle cx="5" cy="5" r="4" fill="var(--muted-foreground)"/></svg>ปิด</span><span><svg width="10" height="10"><circle cx="5" cy="5" r="3.5" fill="none" stroke="var(--foreground)" stroke-dasharray="2 1.5"/></svg>ออฟไลน์</span><span><svg width="12" height="12"><circle cx="6" cy="6" r="5" fill="none" stroke="var(--foreground)" stroke-dasharray="1.5 1"/><circle cx="6" cy="6" r="2" fill="var(--foreground)"/></svg>ขัดข้อง</span><span><svg width="14" height="14"><circle cx="7" cy="7" r="6" fill="none" stroke="var(--foreground)" stroke-width="1.5"/><circle cx="7" cy="7" r="3" fill="var(--foreground)"/></svg>โคมจริง</span></div></div>';
    }
  };
  /* ---- Task 1–3: command status (DeviceCommand states) ---- */
  var CMD = {
    accepted: ["badge-dashed", "clock", "รับคำสั่ง"],
    delivered: ["badge-outline", "chevronR", "ส่งถึงโคม"],
    confirmed: ["badge-outline", "check", "โคมยืนยัน"],
    expired: ["badge-dashed", "x", "หมดเวลา"],
    failed: ["", "x", "ส่งไม่สำเร็จ"],
    rejected: ["", "alert", "ปฏิเสธ"],
    partial: ["badge-secondary", "split", "สำเร็จบางส่วน"],
    pending: ["badge-dashed", "calendar", "รอถึงเวลา"]
  };
  H.cmd = function (state, detail) {
    var c = CMD[state] || CMD.accepted;
    return '<span class="row" style="gap:6px;flex-wrap:nowrap"><span class="badge ' + c[0] + '">' + icon(c[1], "icon-sm") + c[2] + "</span>" + (detail ? '<span class="muted small">' + esc(detail) + "</span>" : "") + "</span>";
  };
  H.cmdLegend = function () {
    return '<details class="cmd-legend"><summary class="small muted">ความหมายของสถานะคำสั่ง</summary><div class="list small" style="margin-top:8px">' +
      [["accepted", "ระบบรับคำสั่งและบันทึกแล้ว กำลังส่ง"], ["delivered", "ส่งถึงโคมแล้ว รอโคมยืนยัน"], ["confirmed", "โคมยืนยันว่าทำตามแล้ว"], ["expired", "โคมไม่ตอบภายใน 90 วินาที"], ["failed", "ส่งไม่ออกจากระบบ (publish_failed)"], ["rejected", "ไม่ส่ง เพราะค่าหรี่ต่ำกว่าขั้นต่ำของรุ่น"], ["partial", "สั่งกลุ่ม บางดวงถูกข้ามหรือไม่ตอบ"]]
        .map(function (r) { return '<div class="list-row" style="padding:6px 0">' + H.cmd(r[0]) + '<span class="muted">' + r[1] + "</span></div>"; }).join("") + "</div></details>";
  };

  H.realBadge = function (d) { return d.real ? '<span class="badge">' + icon("lamp", "icon-sm") + "โคมจริง</span>" : '<span class="badge badge-dashed">จำลอง (sim)</span>'; };
  /* ---- Task 0 + 4 + 8: lamp card used in pin popup and map side panel ---- */
  H.pinCard = function (d, o) {
    o = o || {};
    var v = function (x, u) { return x == null || x === 0 && u !== "%" ? "—" : x + (u ? " " + u : ""); };
    var head = '<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><div class="mono" style="font-weight:600">' + d.id + '</div><div class="muted small">' + esc(d.zone) + " · " + (d.kind === "cabinet" ? "ตู้ควบคุม" : d.model) + "</div></div>" +
      (o.close ? '<button type="button" class="btn btn-ghost btn-icon btn-sm" data-pop-close aria-label="ปิด">' + icon("x") + "</button>" : "") + "</div>";
    var badges = '<div class="row">' + H.status(d.state) + (d.state === "online" && d.kind !== "cabinet" ? H.status(d.on ? "on" : "off") : "") + H.realBadge(d) + (d.kind === "cabinet" ? '<span class="badge badge-secondary">' + icon("lots", "icon-sm") + "ตู้ควบคุม</span>" : "") + "</div>";
    var vals = '<div class="kv">' +
      (d.kind === "cabinet" ? "" : '<div><span>ความสว่าง</span><b>' + (d.state === "online" ? (d.on ? d.dim + "%" : "ปิด") : "—") + "</b></div>") +
      '<div><span>กำลังไฟ</span><b>' + v(d.power, "W") + '</b></div><div><span>กระแส</span><b>' + v(d.current, "A") + '</b></div><div><span>แรงดัน</span><b>' + v(d.voltage, "V") + '</b></div><div><span>kWh วันนี้</span><b>' + v(d.kwhToday, "kWh") + '</b></div><div><span>PF</span><b>' + v(d.pf) + "</b></div></div>";
    var ctl;
    if (d.kind === "cabinet") ctl = '<p class="muted small">' + icon("info", "icon-sm") + " ตู้ควบคุมไม่มีปุ่มสั่งงาน สั่งผ่านโซนหรือโคมแต่ละดวง</p>";
    else if (d.state !== "online") ctl = '<p class="muted small">สั่งงานไม่ได้ขณะโคมออฟไลน์</p>';
    else ctl = '<div data-perm="operate" class="stack" style="gap:10px">' +
      '<div><div class="row" style="justify-content:space-between"><span class="label" style="margin:0">หรี่แสง</span><output class="tabular" data-dim-out>' + (d.dim || 50) + '%</output></div>' +
      '<input type="range" class="slider" min="0" max="100" step="5" value="' + (d.dim || 50) + '" data-dim-slider data-min="' + d.minDim + '" aria-label="ความสว่าง ' + d.id + '">' +
      '<p class="muted small" data-dim-help>หรี่ได้ต่ำสุด ' + d.minDim + "% · 0% = ปิด</p></div>" +
      '<div class="row">' + H.btn("เปิด", { v: "outline", size: "sm", attrs: 'data-cmd="on"' }) + H.btn("ปิด", { v: "outline", size: "sm", attrs: 'data-cmd="off"' }) + H.btn("หรี่ตามค่า", { size: "sm", attrs: 'data-cmd="dim"' }) + "</div></div>" +
      '<p class="muted small" data-perm-viewer>' + icon("eye", "icon-sm") + " บัญชีนี้ดูได้อย่างเดียว ไม่มีปุ่มสั่งงาน</p>";
    return '<div class="stack" style="gap:12px" data-pin-card data-min="' + d.minDim + '">' + head + badges + vals + '<div class="separator"></div>' + ctl +
      '<div data-cmd-status aria-live="polite"></div><p class="muted small">อัปเดตล่าสุด ' + d.lastSeen + "</p></div>";
  };
  var TABLES = {};
  function plain(html) { return String(html).replace(/<span class="chg[^>]*>[^<]*<\/span>/g, "").replace(/<[^>]+>/g, "").trim(); }

  /* ---------- table rendering (sort + paging) ---------- */
  function renderTable(id) {
    var t = TABLES[id]; var el = document.querySelector('[data-table="' + id + '"]');
    if (!t || !el) return;
    var rows = t.rows.slice();
    if (t.sortKey) rows.sort(function (a, b) { var x = a[t.sortKey], y = b[t.sortKey]; return (x > y ? 1 : x < y ? -1 : 0) * t.dir; });
    var total = rows.length;
    if (t.size) rows = rows.slice(t.page * t.size, t.page * t.size + t.size);
    var primary = t.cols.filter(function (c) { return c.key !== "_c"; })[0];
    el.querySelector("tbody").innerHTML = rows.length ? rows.map(function (r) {
      return "<tr>" + t.cols.map(function (c) {
        var cls = [c.num ? "num" : "", c === primary ? "cell-primary" : "", c.key === "_c" ? "cell-check" : "", /^_m?$/.test(c.key) ? "cell-menu" : ""].join(" ").trim();
        return "<td" + (cls ? ' class="' + cls + '"' : "") + (c.hide ? " hidden" : "") + ' data-label="' + esc(plain(c.label)) + '">' + (c.render ? c.render(r) : esc(r[c.key])) + "</td>";
      }).join("") + "</tr>";
    }).join("") : '<tr><td colspan="' + t.cols.length + '" class="muted" style="text-align:center;padding:24px">ไม่มีข้อมูลในขอบเขตที่เลือก</td></tr>';
    el.querySelectorAll("[data-sort]").forEach(function (b) {
      var th = b.closest("th");
      th.setAttribute("aria-sort", b.dataset.sort === t.sortKey ? (t.dir > 0 ? "ascending" : "descending") : "none");
    });
    var pager = document.querySelector('[data-pager="' + id + '"]');
    if (pager && t.size) {
      var pages = Math.max(1, Math.ceil(total / t.size));
      var info = document.querySelector('[data-pager-info="' + id + '"]');
      info.textContent = "แสดง " + (total ? t.page * t.size + 1 : 0) + "–" + Math.min(total, (t.page + 1) * t.size) + " จาก " + total + " รายการ";
      var html = '<button class="btn btn-outline btn-sm" data-page-go="prev" ' + (t.page ? "" : "disabled") + ' aria-label="หน้าก่อนหน้า">' + icon("chevronL") + "</button>";
      for (var p = 0; p < pages; p++) html += '<button class="btn btn-sm ' + (p === t.page ? "btn-outline" : "btn-ghost") + '" data-page-go="' + p + '"' + (p === t.page ? ' aria-current="page"' : "") + ">" + (p + 1) + "</button>";
      html += '<button class="btn btn-outline btn-sm" data-page-go="next" ' + (t.page < pages - 1 ? "" : "disabled") + ' aria-label="หน้าถัดไป">' + icon("chevronR") + "</button>";
      pager.innerHTML = html;
    }
  }

  /* ---------- navigation (Slice 1 only) ---------- */
  var NAV = [
    { group: "ภาพรวม", items: [["dashboard", "Dashboard", "dashboard"], ["map", "แผนที่", "map"]] },
    { group: "อุปกรณ์และสั่งงาน", items: [["devices", "อุปกรณ์", "lamp"], ["remote", "สั่งงานระยะไกล", "remote"], ["zones-control", "โซนและการควบคุม", "zones"], ["lots", "Lot", "lots"]] },
    { group: "พลังงานและรายงาน", items: [["energy-budgets", "งบพลังงาน", "budget"], ["reports", "รายงาน", "reports"]] },
    { group: "ผู้ดูแล", items: [["audit-logs", "บันทึกการใช้งาน", "audit"], ["user-management", "ผู้ใช้งาน", "users"], ["settings", "ตั้งค่า", "settings"]] }
  ];

  function sidebarHtml(current) {
    return '<div class="sidebar-head"><div class="brand-mark">' + icon("lightbulb") + '</div><div><div style="font-weight:600;font-size:14px">SmartPole</div><div class="muted small">เทศบาลตัวอย่าง</div></div></div>' +
      '<nav class="sidebar-nav" aria-label="เมนูหลัก">' + NAV.map(function (g) {
        return '<div class="sidebar-group"><div class="sidebar-group-label">' + g.group + "</div>" + g.items.map(function (it) {
          return '<a class="sidebar-item" href="' + it[0] + '.html" title="' + it[1] + '"' + (it[0] === current ? ' aria-current="page"' : "") + ">" + icon(it[2]) + "<span>" + it[1] + "</span>" + (it[0] === "devices" ? '<span class="badge badge-secondary">' + window.MOCK.totals.fault + "</span>" : "") + "</a>";
        }).join("") + "</div>";
      }).join("") + "</nav>" +
      '<div class="sidebar-foot"><span class="avatar">ผด</span><div style="min-width:0"><div style="font-size:13px;font-weight:500">ผู้ดูแลตัวอย่าง</div><div class="muted small">Customer Admin</div></div><a class="btn btn-ghost btn-icon btn-sm" href="login.html?logout=1" style="margin-left:auto" aria-label="ออกจากระบบ" title="ออกจากระบบ">' + icon("logout") + "</a></div>";
  }

  function pageLabel(key) {
    var out = key;
    NAV.forEach(function (g) { g.items.forEach(function (it) { if (it[0] === key) out = it[1]; }); });
    return out;
  }

  /* ---------- page mount ---------- */
  function mount() {
    var key = document.body.dataset.page;
    var def = (window.PAGES || {})[key];
    if (!def) return;
    if (localStorage.getItem("mock-auth") !== "1") { location.replace("login.html?next=" + encodeURIComponent(key)); return; }
    var mode = localStorage.getItem("mock-mode") || "new";
    var role = localStorage.getItem("mock-role") || "admin";
    document.documentElement.setAttribute("data-role", role);
    if (localStorage.getItem("mock-theme") === "dark") document.documentElement.classList.add("dark");

    var group = "";
    NAV.forEach(function (g) { g.items.forEach(function (it) { if (it[0] === key) group = g.group; }); });

    document.body.innerHTML =
      '<div class="shell"><aside class="sidebar">' + sidebarHtml(key) + "</aside>" +
      '<div style="min-width:0"><header class="topbar">' +
      '<button type="button" class="btn btn-ghost btn-icon btn-sm menu-toggle" data-open-sheet="nav-sheet" aria-label="เปิดเมนู">' + icon("menu") + "</button>" +
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">หน้าจำลอง</a>' + icon("chevronR", "icon-sm") + '<span class="hide-sm">' + group + "</span>" + '<span class="hide-sm">' + icon("chevronR", "icon-sm") + "</span>" + '<span aria-current="page">' + pageLabel(key) + "</span></nav>" +
      '<div class="spacer"></div>' +
      '<select class="select input-sm role-select" data-role-select aria-label="จำลองบทบาท"><option value="admin">Admin</option><option value="operator">Operator</option><option value="viewer">Viewer</option></select>' +
      '<div class="toggle-group" role="group" aria-label="เลือกมุมมอง" data-mode-group><button type="button" data-mode="old" aria-pressed="' + (mode === "old") + '">เดิม</button><button type="button" data-mode="new" aria-pressed="' + (mode === "new") + '">ใหม่</button></div>' +
      '<button type="button" class="btn btn-outline btn-sm" data-open-sheet="reason-sheet">' + icon("info") + '<span class="hide-sm">เหตุผลการปรับ</span></button>' +
      '<button type="button" class="btn btn-ghost btn-icon btn-sm" data-theme-toggle aria-label="สลับธีมสว่าง/มืด" data-tip="สลับธีม">' + icon("moon") + "</button>" +
      "</header>" +
      '<main class="main" id="main">' +
      '<div data-mode-view="old"' + (mode === "old" ? "" : " hidden") + ">" + def.old() + "</div>" +
      '<div data-mode-view="new"' + (mode === "new" ? "" : " hidden") + ">" + def.new() + "</div>" +
      "</main></div></div>" +
      '<div class="overlay" data-overlay hidden></div>' +
      '<aside class="sheet sheet-left" id="nav-sheet" role="dialog" aria-modal="true" aria-label="เมนู" hidden><div class="sidebar" style="position:static;height:100%;border:0">' + sidebarHtml(key) + "</div></aside>" +
      '<aside class="sheet" id="reason-sheet" role="dialog" aria-modal="true" aria-labelledby="reason-title" hidden>' +
      '<div class="sheet-header"><h2 class="dialog-title" id="reason-title">เหตุผลการปรับ · ' + pageLabel(key) + '</h2><p class="dialog-desc">' + (def.summary || "") + "</p>" +
      '<button type="button" class="btn btn-ghost btn-icon btn-sm dialog-close" data-close aria-label="ปิด">' + icon("x") + "</button></div>" +
      '<div class="sheet-body">' + (def.tasks ? '<h3 class="h3" style="margin-bottom:8px">ฟีเจอร์ Slice 1 ในหน้านี้</h3><div class="table-wrap" style="margin-bottom:20px"><table class="table reason-table"><thead><tr><th>Task</th><th>ต้องเห็นบนหน้าเว็บ</th><th>อยู่ตรงไหน</th></tr></thead><tbody>' +
        def.tasks.map(function (t) { return '<tr><td><span class="badge badge-outline">Task ' + t[0] + "</span></td><td>" + t[1] + "</td><td>" + t[2] + "</td></tr>"; }).join("") + "</tbody></table></div>" : "") +
      '<h3 class="h3" style="margin-bottom:8px">การปรับ component</h3><div class="row" style="margin-bottom:12px">' + H.chg("add") + '<span class="small muted">เพิ่ม</span>' + H.chg("move") + '<span class="small muted">ย้าย</span>' + H.chg("merge") + '<span class="small muted">รวม</span>' + H.chg("cut") + '<span class="small muted">ตัด/ซ่อน</span>' + H.chg("keep") + '<span class="small muted">คงไว้</span></div>' +
      '<div class="table-wrap"><table class="table reason-table"><thead><tr><th>Component</th><th>ปรับ</th><th>เหตุผล</th></tr></thead><tbody>' +
      (def.reasons || []).map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + H.chg(r[1]) + "</td><td>" + r[2] + "</td></tr>"; }).join("") +
      "</tbody></table></div>" +
      (def.shadcn ? '<h3 class="h3" style="margin:20px 0 8px">Component ของ shadcn ที่ใช้</h3><div class="row">' + def.shadcn.map(function (c) { return '<span class="badge badge-outline">' + c + "</span>"; }).join("") + "</div>" : "") +
      "</div></aside>" +
      '<div class="dialog" id="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="cd-title" aria-describedby="cd-desc" hidden>' +
      '<h2 class="dialog-title" id="cd-title">ยืนยันการสั่งงาน</h2><p class="dialog-desc" id="cd-desc">คำสั่งจะส่งไปยังโคมที่เลือก ระบบจะแสดงผลเมื่อโคมตอบรับ</p>' +
      '<div class="dialog-footer"><button type="button" class="btn btn-outline" data-close>ยกเลิก</button><button type="button" class="btn" data-close data-toast="ส่งคำสั่งแล้ว รอโคมตอบรับ">ยืนยัน</button></div></div>' +
      '<div class="dialog" id="todo-dialog" role="dialog" aria-modal="true" aria-labelledby="todo-title" aria-describedby="todo-desc" hidden>' +
      '<h2 class="dialog-title" id="todo-title">' + icon("info") + ' ปุ่มนี้ยังไม่สมบูรณ์</h2><p class="dialog-desc" id="todo-desc">หน้าจำลองยังไม่ได้ทำงานของปุ่มนี้</p>' +
      '<div class="stack" style="gap:8px;margin-top:12px"><div class="small muted">ปุ่ม</div><div style="font-weight:500" data-todo-label></div><div class="small muted" style="margin-top:4px">ปุ่มนี้ควรทำ</div><div data-todo-text></div></div>' +
      '<div class="dialog-footer"><button type="button" class="btn" data-close>เข้าใจแล้ว</button></div></div>' +
      '<div role="status" aria-live="polite" id="toast" style="position:fixed;right:16px;bottom:16px;z-index:90"></div>';

    Object.keys(TABLES).forEach(renderTable);
    document.querySelector("[data-role-select]").value = role;
    /* containers create a containing block for position:fixed, so move page dialogs to <body> */
    document.querySelectorAll("#main .dialog, #main .sheet").forEach(function (d) { document.body.appendChild(d); });
    if (def.after) def.after();
    wire();
  }

  /* ---------- behaviour ---------- */
  var lastFocus = null;
  function openLayer(el) {
    lastFocus = document.activeElement;
    closeMenus();
    document.querySelector("[data-overlay]").hidden = false;
    el.hidden = false;
    var f = el.querySelector("button,a,input,select"); if (f) f.focus();
  }
  function closeLayers() {
    document.querySelectorAll(".sheet,.dialog").forEach(function (s) { s.hidden = true; });
    var ov = document.querySelector("[data-overlay]"); if (ov) ov.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  function closeMenus(except) {
    document.querySelectorAll(".menu").forEach(function (m) { if (m !== except) { m.hidden = true; var b = m.previousElementSibling; if (b) b.setAttribute("aria-expanded", "false"); } });
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    t.innerHTML = '<div class="card" style="padding:12px 16px;display:flex;gap:10px;align-items:center;box-shadow:var(--shadow-lg)">' + icon("check") + "<span>" + esc(msg) + "</span></div>";
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.innerHTML = ""; }, 2600);
  }

  function wire() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      var b;
      if ((b = t.closest("[data-mode]"))) {
        var m = b.dataset.mode; localStorage.setItem("mock-mode", m);
        document.querySelectorAll("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.mode === m)); });
        document.querySelectorAll("[data-mode-view]").forEach(function (v) { v.hidden = v.dataset.modeView !== m; });
        return;
      }
      if ((b = t.closest("[data-pin]"))) { openPin(b); return; }
      if (t.closest("[data-pop-close]")) { closePins(); return; }
      if ((b = t.closest("[data-cmd]"))) { runCmd(b); return; }
      if ((b = t.closest("[data-oneoff]"))) { oneOff(b.closest("[data-oneoff-box]")); return; }
      if ((b = t.closest("[data-oneoff-skip]"))) { oneOffFire(b.closest("[data-oneoff-box]")); return; }
      if ((b = t.closest("[data-theme-toggle]"))) {
        var dark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("mock-theme", dark ? "dark" : "light"); return;
      }
      if ((b = t.closest("[data-open-sheet]"))) { openLayer(document.getElementById(b.dataset.openSheet)); return; }
      if ((b = t.closest("[data-confirm]"))) { openLayer(document.getElementById("confirm-dialog")); return; }
      if (t.closest("[data-close]")) { var tt = t.closest("[data-toast]"); closeLayers(); if (tt) toast(tt.dataset.toast); return; }
      if (t.closest("[data-overlay]")) { closeLayers(); return; }
      if ((b = t.closest("[data-dropdown]"))) {
        var menu = b.nextElementSibling; var open = menu.hidden;
        closeMenus(menu); menu.hidden = !open; b.setAttribute("aria-expanded", String(open));
        if (open) { var first = menu.querySelector(".menu-item"); if (first) first.focus(); }
        return;
      }
      if ((b = t.closest(".menu-item"))) {
        if (b.querySelector("input")) return; /* checkbox items (columns) stay open and toggle in place */
        closeMenus();
        if (b.hasAttribute("data-toast")) toast(b.dataset.toast); else act(b);
        return;
      }
      if (!t.closest(".menu")) closeMenus();
      if ((b = t.closest("[data-tab]"))) {
        var gid = b.dataset.tab;
        document.querySelectorAll('[data-tab="' + gid + '"]').forEach(function (x) {
          var on = x === b; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1;
          var p = document.getElementById(x.getAttribute("aria-controls")); if (p) p.hidden = !on;
        });
        return;
      }
      if ((b = t.closest("[data-toggle-item]"))) {
        b.parentElement.querySelectorAll("[data-toggle-item]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        return;
      }
      if ((b = t.closest("[data-sort]"))) {
        var id = b.closest("[data-table]").dataset.table, tb = TABLES[id];
        if (tb.sortKey === b.dataset.sort) tb.dir *= -1; else { tb.sortKey = b.dataset.sort; tb.dir = 1; }
        renderTable(id); return;
      }
      if ((b = t.closest("[data-page-go]"))) {
        var pid = b.parentElement.dataset.pager, pt = TABLES[pid], v = b.dataset.pageGo;
        pt.page = v === "prev" ? pt.page - 1 : v === "next" ? pt.page + 1 : +v;
        renderTable(pid); return;
      }
      if ((b = t.closest("[data-zone-pick]"))) { e.preventDefault(); pickZone(b); return; }
      if ((b = t.closest("[data-settings-nav]"))) { e.preventDefault(); settingsNav(b); return; }
      if ((b = t.closest("[data-toast]"))) { toast(b.dataset.toast); return; }
      /* any other button (or a "#" link) has no handler of its own: run a mock action or explain it */
      b = t.closest('button, a[href="#"]');
      if (b && !b.disabled && !(b.type === "submit" && b.form)) { e.preventDefault(); act(b); }
    });
    document.addEventListener("input", function (e) {
      var sl = e.target.closest && e.target.closest("[data-dim-slider]");
      if (sl) dimUpdate(sl);
    });
    document.addEventListener("change", function (e) {
      if (e.target.matches("[data-role-select]")) { localStorage.setItem("mock-role", e.target.value); document.documentElement.setAttribute("data-role", e.target.value); toast("จำลองบทบาท: " + e.target.value); return; }
      if (e.target.matches("[data-map-error-toggle]")) { document.querySelectorAll(".map").forEach(function (m) { m.classList.toggle("is-error", e.target.checked); }); closePins(); return; }
      if (e.target.matches("[data-real-filter]")) { realFilter(e.target); return; }
      if (e.target.matches("[data-col-toggle]")) { toggleCol(e.target); return; }
      var sel = e.target.closest && e.target.closest("[data-sort-select]");
      if (!sel) return;
      var st = TABLES[sel.dataset.sortSelect], v = sel.value.split(":");
      st.sortKey = v[0] || null; st.dir = +v[1] || 1; renderTable(sel.dataset.sortSelect);
    });
    var wasNarrow = window.innerWidth < 640;
    window.addEventListener("resize", function () {
      var n = window.innerWidth < 640;
      if (n !== wasNarrow) { wasNarrow = n; sessionStorage.setItem("mock-scroll", String(window.scrollY)); location.reload(); }
    });
    var sy = sessionStorage.getItem("mock-scroll"); if (sy) { sessionStorage.removeItem("mock-scroll"); window.scrollTo(0, +sy); }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenus(); closePins(); closeLayers(); }
      var tab = e.target.closest && e.target.closest("[data-tab]");
      if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        var all = Array.prototype.slice.call(document.querySelectorAll('[data-tab="' + tab.dataset.tab + '"]'));
        var n = all[(all.indexOf(tab) + (e.key === "ArrowRight" ? 1 : all.length - 1)) % all.length];
        n.click(); n.focus();
      }
      var mi = e.target.closest && e.target.closest(".menu-item");
      if (mi && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        var items = Array.prototype.slice.call(mi.parentElement.querySelectorAll(".menu-item"));
        items[(items.indexOf(mi) + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
      }
    });
  }


  function devById(id) { return window.MOCK.devices.filter(function (d) { return d.id === id; })[0]; }
  function closePins() { document.querySelectorAll(".map-popover").forEach(function (p) { if (p._pin) p._pin.focus(); p.remove(); }); }
  function openPin(pin) {
    closePins();
    var d = devById(pin.dataset.pin), map = pin.closest(".map");
    var pop = document.createElement("div");
    pop.className = "map-popover card"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "โคม " + d.id);
    pop.innerHTML = '<div class="card-content">' + H.pinCard(d, { close: true }) + "</div>";
    var x = parseFloat(pin.style.left), y = parseFloat(pin.style.top);
    pop.style.left = x > 55 ? "auto" : "calc(" + x + "% + 14px)";
    pop.style.right = x > 55 ? "calc(" + (100 - x) + "% + 14px)" : "auto";
    pop.style.top = "clamp(8px, calc(" + y + "% - 120px), calc(100% - 340px))";
    pop._pin = pin; map.appendChild(pop);
    var f = pop.querySelector("button"); if (f) f.focus();
  }
  function dimUpdate(sl) {
    var v = +sl.value, min = +sl.dataset.min, box = sl.closest("[data-pin-card],[data-dim-box]");
    var out = box.querySelector("[data-dim-out]"); if (out) out.textContent = v === 0 ? "ปิด" : v + "%";
    var help = box.querySelector("[data-dim-help]");
    if (help) {
      if (!help.dataset.base) help.dataset.base = help.innerHTML;
      help.innerHTML = v > 0 && v < min ? '<span class="badge">' + icon("alert", "icon-sm") + "ต่ำกว่าขั้นต่ำ (" + min + "%) ระบบจะปฏิเสธ</span>" : help.dataset.base;
    }
    var warn = box.querySelector("[data-dim-warn]");
    if (warn) {
      var zone = warn.dataset.zone;
      var ds = window.MOCK.devices.filter(function (d) { return d.zone === zone && d.kind !== "cabinet" && d.state === "online"; });
      var skip = ds.filter(function (d) { return v > 0 && v < d.minDim; });
      warn.innerHTML = skip.length ? '<div class="alert">' + icon("alert") + '<div class="alert-title">' + skip.length + " ดวงจะถูกข้าม · " + (ds.length - skip.length) + ' ดวงได้รับคำสั่ง</div><div class="alert-desc">โคมหรี่ต่ำกว่าประมาณ 10% ไม่ได้ ดวงที่หรี่ไม่ถึงจะถูกข้ามและแจ้งในผลคำสั่ง ดวงอื่นยังได้รับคำสั่งตามปกติ (below_min_level) · ถ้าต้องการปิดให้ใช้ 0%</div></div>'
        : '<div class="alert">' + icon("check") + '<div class="alert-title">ทุกดวงที่ออนไลน์ได้รับคำสั่ง (' + ds.length + ' ดวง)</div><div class="alert-desc">' + (v === 0 ? "0% = ปิดไฟ" : "ทุกรุ่นหรี่ถึงค่านี้ได้") + "</div></div>";
    }
  }
  /* ---------- buttons without their own handler ----------
     ACTIONS: buttons the mock can really perform (by visible label).
     TODO: what the real button should do; shown in a dialog because the mock has no behaviour for it yet. */
  function labelOf(el) { return (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim(); }
  function goPage(k) { return function () { location.href = k + ".html"; }; }
  function openId(id) { return function () { openLayer(document.getElementById(id)); }; }
  function say(msg) { return function () { toast(msg); }; }
  var ACTIONS = {
    "Map": goPage("map"), "Open map": goPage("map"), "เปิดแผนที่": goPage("map"), "Placement map": goPage("map"),
    "ดูบนแผนที่": goPage("map"), "ดูตำแหน่งบนแผนที่": goPage("map"),
    "Devices": goPage("devices"), "ดูทั้งหมด": goPage("devices"), "ดูโคมใน Lot": goPage("devices"),
    "Reports": goPage("reports"), "สั่งเปิด/ปิด": goPage("remote"),
    "ส่งออก": exportCsv, "ส่งออก CSV": exportCsv, "CSV": exportCsv,
    "ส่งออก PDF": printPage, "PDF": printPage,
    "รีเฟรช": refresh, "รีเฟรชข้อมูล": refresh,
    "จัดให้เห็นทุกดวง": fitMap, "เต็มจอ": fullMap,
    "ล้าง": resetForm, "Clear": resetForm, "ยกเลิก": resetForm, "Cancel changes": resetForm,
    "Scan QR": openId("qr-dialog"), "Invite member": openId("invite-dialog"), "Edit plan": openId("budget-sheet"), "Delete": openId("audit-delete"),
    "Send": openId("confirm-dialog"), "ON": openId("confirm-dialog"), "OFF": openId("confirm-dialog"), "DIM": openId("confirm-dialog"),
    "Save": say("บันทึกแล้ว"), "Save default": say("บันทึกค่าเริ่มต้นแล้ว"), "Save budget plan": say("บันทึกแผนงบพลังงานแล้ว"),
    "Clear customer default": say("ล้างค่าเริ่มต้นของลูกค้าแล้ว"),
    "ส่งคำเชิญอีกครั้ง": say("ส่งคำเชิญอีกครั้งแล้ว"), "Resend": say("ส่งคำเชิญอีกครั้งแล้ว")
  };
  var FILTER_TODO = "ใช้ตัวกรองที่เลือกกับข้อมูลแล้วโหลดผลใหม่ (ในโหมด 'ใหม่' ตัวกรองมีผลทันทีที่เลือก จึงตัดปุ่มนี้ออก)";
  var XLSX_TODO = "ส่งออกข้อมูลเดียวกับ CSV เป็นไฟล์ .xlsx เปิดใน Excel ได้ทันที (หน้าจำลองส่งออกได้เฉพาะ CSV ให้ลองเลือก CSV)";
  var TODO = {
    "Apply": FILTER_TODO, "Apply filters": FILTER_TODO,
    "ตั้งค่าการแสดงผล": "เปิดแผงเลือกสิ่งที่แสดงบนแผนที่: เส้นแบ่งโซน ป้ายชื่อโคม และแบบแผนที่ (ถนน / ดาวเทียม)",
    "Map display settings": "เปิดแผงเลือกสิ่งที่แสดงบนแผนที่: เส้นแบ่งโซน ป้ายชื่อโคม และแบบแผนที่ (ถนน / ดาวเทียม)",
    "ตัวกรองอื่น": "เปิดแผงตัวกรองเพิ่มเติม: ชั้น (Floor), ชนิด Marker และบัญชี (Account scope) ที่ย้ายออกจากแถบตัวกรองหลัก",
    "Filters": "เปิด/ปิดฟอร์มตัวกรองของตารางอุปกรณ์",
    "Inventory": "ไปหน้าคลังอุปกรณ์ (อยู่นอก 11 หน้าของ Slice 1 จึงไม่มีในหน้าจำลอง)",
    "Faults": "ไปหน้ารายการโคมขัดข้อง (อยู่นอก Slice 1 ในโหมดใหม่ดูได้จากตัวกรอง 'ขัดข้อง' ในหน้าอุปกรณ์)",
    "Open": "เปิดหน้ารายละเอียดของแถวนี้",
    "View": "เปิดรายละเอียดบันทึก: ใคร ทำอะไร เมื่อไร ค่าก่อน/หลังการเปลี่ยน และที่มา (เว็บ / API)",
    "ดูรายละเอียด": "เปิดหน้ารายละเอียดของรายการนี้ เช่น โคม: ค่าสด V · A · W, kWh วันนี้, ประวัติคำสั่ง และตำแหน่ง",
    "เพิ่มอุปกรณ์": "เปิดฟอร์มเพิ่มโคม (เฉพาะ Admin): Lamp ID, Node ID, IMEI, Lot และโซน ตรวจค่าซ้ำก่อนบันทึก",
    "เพิ่ม Tag": "เปิดฟอร์มสร้าง Tag ในโซนนี้ แล้วเลือกโคมที่จะติด Tag เพื่อสั่งงานเป็นกลุ่ม",
    "แก้ไขโซน": "เปิดฟอร์มแก้ชื่อโซน ขอบเขตบนแผนที่ และตารางเวลาเริ่มต้นของโซน",
    "ลบโซน": "ถามยืนยันก่อน แล้วลบโซน โคมในโซนย้ายไปเป็น 'ไม่มีโซน' และบันทึกลงบันทึกการใช้งาน ย้อนกลับไม่ได้",
    "Distribute evenly": "แบ่งโควตาพลังงานทั้งปีเท่ากันทุกเดือน แล้วเติมลงตารางรายเดือน",
    "Apply seasonal profile": "แบ่งโควตาตามฤดู (เดือนที่กลางคืนยาวใช้ไฟมากกว่า) แล้วเติมลงตารางรายเดือน",
    "Excel": XLSX_TODO, "Excel (.xlsx)": XLSX_TODO,
    "Permissions": "แสดงตารางสิทธิ์ของแต่ละบทบาท (Admin / Operator / Viewer) ว่าเห็นหน้าไหนและสั่งงานอะไรได้",
    "สิทธิ์ตามบทบาท": "แสดงตารางสิทธิ์ของแต่ละบทบาท (Admin / Operator / Viewer) ว่าเห็นหน้าไหนและสั่งงานอะไรได้",
    "Deactivate": "ถามยืนยัน แล้วปิดบัญชีสมาชิก ผู้ใช้เข้าสู่ระบบไม่ได้ เซสชันที่เปิดอยู่ถูกตัด และบันทึกลงบันทึกการใช้งาน",
    "ปิดการใช้งาน": "ถามยืนยัน แล้วปิดบัญชีสมาชิก ผู้ใช้เข้าสู่ระบบไม่ได้ เซสชันที่เปิดอยู่ถูกตัด และบันทึกลงบันทึกการใช้งาน",
    "เปลี่ยนบทบาท": "เปิดตัวเลือกบทบาทใหม่ของสมาชิก (Admin / Operator / Viewer) แล้วบันทึกลงบันทึกการใช้งาน",
    "อัปโหลด": "เลือกไฟล์โลโก้ (PNG หรือ SVG) แสดงตัวอย่าง แล้วใช้กับหน้าเว็บและรายงานของหน่วยงานเมื่อกดบันทึก",
    "หน่วยงาน": "แสดงข้อมูลหน่วยงาน: ชื่อ ที่อยู่ ผู้ติดต่อ และ Lot ตามสัญญา ให้ Admin แก้ไขได้"
  };
  function act(el) {
    var label = labelOf(el), f = ACTIONS[label];
    if (f && !el.dataset.todo) { f(el); return; }
    todo(label, el.dataset.todo || TODO[label]);
  }
  function todo(label, text) {
    var d = document.getElementById("todo-dialog");
    d.querySelector("[data-todo-label]").textContent = label || "(ไม่มีชื่อปุ่ม)";
    d.querySelector("[data-todo-text]").textContent = text || "ยังไม่ได้กำหนดหน้าที่ของปุ่มนี้ ควรระบุใน brief หรือ task ก่อนทำต่อ";
    openLayer(d);
  }
  function scopeOf(el) { return el.closest(".card") || el.closest("[data-mode-view]") || document; }
  function cellText(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent.replace(/\s+/g, " ").trim(); }
  function exportCsv(el) {
    var view = el.closest("[data-mode-view]") || document.querySelector("[data-mode-view]:not([hidden])");
    var card = el.closest(".card"), table = (card && card.querySelector("table:not(.reason-table)")) || view.querySelector("table:not(.reason-table)");
    if (!table) { todo(labelOf(el), "ส่งออกข้อมูลของรายงานที่เลือกเป็น CSV (ส่วนนี้ยังไม่มีตารางข้อมูลในหน้าจำลอง)"); return; }
    var lines, tb = TABLES[table.dataset.table];
    if (tb) {
      var cols = tb.cols.filter(function (c) { return !/^_/.test(c.key); });
      lines = [cols.map(function (c) { return plain(c.label); })].concat(tb.rows.map(function (r) {
        return cols.map(function (c) { return c.render ? cellText(c.render(r)) : String(r[c.key] == null ? "" : r[c.key]); });
      }));
    } else {
      lines = [].map.call(table.rows, function (tr) { return [].map.call(tr.cells, function (c) { return c.textContent.replace(/\s+/g, " ").trim(); }); });
    }
    var csv = "\ufeff" + lines.map(function (r) { return r.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
    var a = document.createElement("a"), key = document.body.dataset.page || "export";
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = key + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast("ส่งออก CSV แล้ว " + (lines.length - 1) + " แถว");
  }
  function printPage() { toast("เปิดหน้าพิมพ์ เลือก 'บันทึกเป็น PDF'"); setTimeout(function () { window.print(); }, 50); }
  function refresh() {
    var now = new Date();
    toast("อัปเดตข้อมูลแล้ว · " + String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") + " น.");
  }
  function fitMap(el) {
    var map = el.closest(".map"); if (!map) return;
    closePins(); map.classList.remove("only-real", "only-sim");
    var sel = (map.closest("[data-mode-view]") || document).querySelector("[data-real-filter]");
    if (sel && sel.value !== "all") { sel.value = "all"; realFilter(sel); }
    toast("แสดงโคมครบ " + map.querySelectorAll(".map-pin").length + " ดวง");
  }
  function fullMap(el) {
    var map = el.closest(".map"); if (!map) return;
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (map.requestFullscreen) map.requestFullscreen().catch(function () { map.classList.toggle("is-full"); });
    else map.classList.toggle("is-full");
  }
  function resetForm(el) {
    var scope = el.closest("form, .dialog, .sheet, .card") || scopeOf(el);
    scope.querySelectorAll("input, select, textarea").forEach(function (f) {
      if (f.type === "checkbox" || f.type === "radio") f.checked = f.defaultChecked;
      else if (f.tagName === "SELECT") [].forEach.call(f.options, function (o) { o.selected = o.defaultSelected; });
      else f.value = f.defaultValue;
    });
    var dim = scope.querySelector("[data-dim-slider]"); if (dim) dimUpdate(dim);
    toast(labelOf(el) === "ยกเลิก" || labelOf(el) === "Cancel changes" ? "ยกเลิกการแก้ไข คืนค่าเดิมแล้ว" : "ล้างค่าแล้ว");
  }
  function toggleCol(box) {
    var view = box.closest("[data-mode-view]") || document, table = view.querySelector("table[data-table]"); if (!table) return;
    var tb = TABLES[table.dataset.table], key = box.dataset.colToggle;
    tb.cols.forEach(function (c) { if (c.key === key) c.hide = !box.checked; });
    var th = table.querySelector('th[data-col="' + key + '"]'); if (th) th.hidden = !box.checked;
    renderTable(table.dataset.table);
  }
  function pickZone(a) {
    var list = a.closest(".rail-list");
    list.querySelectorAll("[data-zone-pick]").forEach(function (x) { var on = x === a; x.style.background = on ? "var(--accent)" : ""; if (on) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); });
    var grid = a.closest(".grid"), h = grid && grid.querySelector(".stack .h3");
    if (h) { h.textContent = a.dataset.zonePick; var sub = h.nextElementSibling; if (sub) sub.textContent = sub.textContent.replace(/^\d+ ดวง/, a.dataset.lamps + " ดวง"); }
    toast("เลือกโซน " + a.dataset.zonePick);
  }
  function settingsNav(a) {
    a.parentElement.querySelectorAll("[data-settings-nav]").forEach(function (x) { if (x === a) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current"); });
    var name = a.dataset.settingsNav, card = [].find.call(a.closest(".grid").querySelectorAll(".card"), function (c) { var t = c.querySelector(".card-title"); return t && t.textContent.trim().indexOf(name) === 0; });
    if (card) { card.scrollIntoView({ behavior: "smooth", block: "start" }); card.setAttribute("tabindex", "-1"); card.focus({ preventScroll: true }); }
    else todo(name, TODO[name]);
  }

  function runCmd(btn) {
    var card = btn.closest("[data-pin-card]"), box = card || btn.closest("[data-cmd-box]");
    var st = box.querySelector("[data-cmd-status]");
    var sl = box.querySelector("[data-dim-slider]");
    var kind = btn.dataset.cmd, v = sl ? +sl.value : 0, min = sl ? +sl.dataset.min : 0;
    var label = kind === "on" ? "เปิด" : kind === "off" ? "ปิด" : (v === 0 ? "ปิด (0%)" : "หรี่ " + v + "%");
    if (kind === "dim" && v > 0 && v < min) { st.innerHTML = H.cmd("rejected", label + " · ต่ำกว่าขั้นต่ำ " + min + "%"); return; }
    var steps = [["accepted", "รอส่ง"], ["delivered", "รอโคมยืนยัน"], ["confirmed", "โคมตอบกลับแล้ว"]];
    steps.forEach(function (s, i) { setTimeout(function () { st.innerHTML = H.cmd(s[0], label + " · " + s[1]); }, i * 900); });
  }
  /* demo kit: show real lamps / sim only, on maps and device tables in the same view */
  function realFilter(sel) {
    var v = sel.value, scope = sel.closest("[data-mode-view]") || document;
    closePins();
    scope.querySelectorAll(".map").forEach(function (m) { m.classList.toggle("only-real", v === "real"); m.classList.toggle("only-sim", v === "sim"); });
    scope.querySelectorAll("[data-table]").forEach(function (el) {
      var id = el.dataset.table, t = TABLES[id];
      if (!t || !t.all.length || !("real" in t.all[0])) return;
      t.rows = t.all.filter(function (r) { return v === "all" || (v === "real") === !!r.real; });
      t.page = 0; renderTable(id);
    });
  }
  /* Task 5: one-off schedule a few minutes ahead, so the committee sees it fire */
  function oneOff(box) {
    clearInterval(box._t);
    var st = box.querySelector("[data-oneoff-status]"), hm = box.querySelector("[data-oneoff-time]").value.split(":");
    var at = new Date(); at.setHours(+hm[0], +hm[1], 0, 0);
    var act = box.querySelector("[data-oneoff-action]"), tgt = box.querySelector("[data-oneoff-target]");
    box._label = act.options[act.selectedIndex].text + " · " + tgt.options[tgt.selectedIndex].text;
    if (at - Date.now() <= 0) { st.innerHTML = H.cmd("rejected", "เวลาที่เลือกผ่านไปแล้ว เลือกเวลาที่ยังมาไม่ถึง"); return; }
    toast("ตั้งเวลาแล้ว: " + box._label + " เวลา " + hm.join(":"));
    var tick = function () {
      var left = Math.round((at - Date.now()) / 1000);
      if (left <= 0) { oneOffFire(box); return; }
      st.innerHTML = '<div class="row" style="justify-content:space-between">' + H.cmd("pending", box._label + " · " + hm.join(":") + " (อีก " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0") + ")") + '<button type="button" class="btn btn-ghost btn-sm" data-oneoff-skip>ข้ามไปถึงเวลา (จำลอง)</button></div>';
    };
    tick(); box._t = setInterval(tick, 1000);
  }
  function oneOffFire(box) {
    clearInterval(box._t);
    var st = box.querySelector("[data-oneoff-status]"), n = /โคมจริง/.test(box._label) ? 3 : +box.dataset.lamps;
    [["accepted", "ถึงเวลา ระบบส่งคำสั่ง"], ["delivered", "ส่งถึงโคม รอยืนยัน"], ["confirmed", n + "/" + n + " ดวงยืนยัน"]].forEach(function (s, i) {
      setTimeout(function () { st.innerHTML = H.cmd(s[0], box._label + " · " + s[1]); }, i * 900);
    });
  }
  window.H = H;
  window.MOCK_NAV = NAV;
  document.addEventListener("DOMContentLoaded", mount);
})();
