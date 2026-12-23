/* Page definitions: old() = current layout order (upstream/main 6e732322) in shadcn style,
   new() = proposed layout, reasons = [component, add|move|merge|cut|keep, why]. */
(function () {
  "use strict";
  var M = window.MOCK, T = M.totals;

  function header(title, desc, actions, extra) {
    return '<div class="page-header"><div><h1 class="h1">' + title + (extra || "") + "</h1>" + (desc ? '<p class="muted" style="margin-top:4px">' + desc + "</p>" : "") + '</div><div class="actions">' + (actions || "") + "</div></div>";
  }
  function oldHeader(title, buttons) {
    /* current shared header: title + live label + 3 link buttons */
    return '<div class="card" style="margin-bottom:16px"><div class="card-content row" style="justify-content:space-between"><div class="row"><h1 class="h1">' + title + '</h1><span class="badge badge-outline"><span class="dot"></span>Live telemetry</span></div><div class="row">' + (buttons || []).map(function (b) { return H.btn(b, { v: "outline", size: "sm" }); }).join("") + "</div></div></div>";
  }
  function moreMenu(items) {
    return '<div class="dropdown"><button type="button" class="btn btn-outline btn-sm" data-dropdown aria-haspopup="menu" aria-expanded="false">' + H.icon("more") + '<span>เพิ่มเติม</span></button><div class="menu" role="menu" hidden>' +
      items.map(function (i) { return i === "-" ? '<div class="menu-sep"></div>' : '<button class="menu-item" role="menuitem">' + H.icon(i[0]) + i[1] + "</button>"; }).join("") + "</div></div>";
  }
  function deviceRows() { return M.devices.map(function (d) { return Object.assign({ live: d.state === "online" ? (d.on ? "on" : "off") : d.state }, d); }); }
  var stateCol = { key: "state", label: "สถานะ", sort: true, render: function (r) { return H.status(r.state); } };
  var lightCol = { key: "dim", label: "แสง", sort: true, num: true, render: function (r) { return r.state === "online" ? (r.on ? r.dim + "%" : "ปิด") : "—"; } };
  var menuCol = { key: "_", label: '<span class="sr-only">การทำงาน</span>', render: function () { return H.rowMenu(); } };
  var lampCol = { key: "id", label: "Lamp ID", sort: true, render: function (r) { return '<span class="mono">' + r.id + "</span>"; } };

  /* demo kit: 3 real lamps vs sim */
  var realLampCol = { key: "id", label: "Lamp ID", sort: true, render: function (r) { return '<span class="mono">' + r.id + "</span>" + (r.real ? ' <span class="badge">โคมจริง</span>' : ""); } };
  function realSelect() {
    var n = M.devices.filter(function (d) { return d.real; }).length;
    return '<select class="select input-sm" data-real-filter aria-label="ชุดเดโม" style="width:auto"><option value="all">โคมจริง + sim</option><option value="real">โคมจริง (' + n + ')</option><option value="sim">เฉพาะ sim</option></select>' + H.chg("add", "ชุดเดโม");
  }

  var PAGES = {};

  /* ================= Dashboard ================= */
  PAGES.dashboard = {
    summary: "จากหน้ารวมข้อมูลที่ยาว 9 ส่วน เหลือ 4 แถว ให้ตอบคำถามแรกของเจ้าหน้าที่ได้ทันที: โคมกี่ดวงทำงาน อยู่ตรงไหน ใช้ไฟเท่าไร",
    shadcn: ["Card", "Badge", "Button", "Dropdown Menu", "Tabs", "Toggle Group", "Select", "Table", "Progress", "Tooltip", "Sheet"],
    old: function () {
      return oldHeader("Dashboard Monitoring", ["Map", "Devices", "Reports"]) +
        '<div class="card" style="margin-bottom:16px"><div class="card-content row" style="justify-content:space-between"><div class="row muted small">' + H.icon("sun") + "ขึ้น 06:38 · ตก 17:52 <span class=\"separator-v\"></span> อัปเดต 18:05:12</div><div class=\"row\">" + H.btn("CSV", { v: "outline", size: "sm", icon: "download" }) + H.btn("PDF", { v: "outline", size: "sm", icon: "download" }) + "</div></div></div>" +
        H.card("ตัวกรอง", "", '<div class="filter-grid">' + H.field("Customer", H.select(["ทั้งหมด"])) + H.field("Zone", H.select(["ทุกโซน"].concat(M.zones))) + H.field("Tag", H.select(["ทุก Tag"].concat(M.tags))) + H.field("Lot", H.select(["ทุก Lot"].concat(M.lots))) +
          H.field("ช่วงเวลา", H.toggleGroup(["24h", "MTD", "YTD"])) + '<div class="row">' + H.btn("Apply", {}) + H.iconBtn("refresh", "รีเฟรช") + "</div></div>") +
        '<div class="grid g-5" style="margin:16px 0">' + H.stat("โคมทั้งหมด", T.total) + H.stat("ออนไลน์", T.online) + H.stat("ออฟไลน์", T.offline) + H.stat("กำลังไฟ", T.powerKw + " kW") + H.stat("พลังงานวันนี้", T.energyToday + " kWh") + "</div>" +
        H.card("All-Lot lamp status map", "", H.map({ h: 340 }), { actions: H.btn("Open map", { v: "outline", size: "sm" }) }) +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("Power demand: total and zones", "", H.lineChart(M.hours.map(function (h) { return h.total; }), { labels: M.hours.map(function (h) { return h.h; }), every: 3 })) + H.card("Energy use by zone", "", H.barList(M.zoneRows.map(function (z) { return { label: z.zone, v: z.energy }; }), "kWh")) + "</div>" +
        '<div style="margin-top:16px">' + H.card("Lighting electrical quality", "", H.tabs([{ label: "Active power <small>W</small>", body: H.lineChart(M.hours.map(function (h) { return h.total / 40; }), {}) }, { label: "Current <small>A</small>", body: "" }, { label: "Voltage <small>V</small>", body: "" }, { label: "Frequency <small>Hz</small>", body: "" }, { label: "Power factor <small>PF</small>", body: "" }])) + "</div>" +
        '<div style="margin-top:16px">' + H.card("12-month energy budget", "", H.barChart(M.budget.map(function (b) { return { label: b.month, a: b.target, b: b.actual }; }), { pair: true })) + "</div>" +
        '<div style="margin-top:16px">' + H.card("Notification and response statistics", "", '<div class="grid g-3"><div><h4 class="h3">Alert trend</h4><div class="skeleton" style="height:90px;margin-top:8px"></div></div><div><h4 class="h3">Alert sources</h4><div class="skeleton" style="height:90px;margin-top:8px"></div></div><div><h4 class="h3">Priority items</h4><div class="skeleton" style="height:90px;margin-top:8px"></div></div></div>') + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("Lamp faults", "Open issues", faultList()) + H.card("Peak load devices", "Highest current power", peakList()) + "</div>" +
        '<div style="margin-top:16px">' + H.card("Zone summary", "Sortable current scope comparison", zoneTable()) + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("Average load by zone", "", H.barList(M.zoneRows.map(function (z) { return { label: z.zone, v: z.average }; }), "W")) + H.card("Data quality by zone", "", H.barList(M.zoneRows.map(function (z) { return { label: z.zone, v: z.coverage }; }), "%")) + "</div>";
    },
    new: function () {
      return header("ภาพรวมระบบไฟ", "อัปเดต 18:05 · ขึ้น 06:38 · ตก 17:52",
          H.select(["วันนี้", "เดือนนี้", "ปีนี้"], { aria: "ช่วงเวลา" }) + H.select(["ทุกโซน"].concat(M.zones), { aria: "โซน" }) +
          moreMenu([["download", "ส่งออก CSV"], ["download", "ส่งออก PDF"], "-", ["refresh", "รีเฟรชข้อมูล"]]) + H.btn("เปิดแผนที่", { icon: "map" }), H.chg("merge", "ตัวกรองย้ายมาอยู่บนหัว")) +
        '<div class="grid g-4">' +
          H.stat("โคมทำงานปกติ" + H.chg("merge"), T.online + " / " + T.total, T.offline + " ออฟไลน์ · " + T.fault + " ขัดข้อง", "lightbulb") +
          H.stat("เปิดอยู่ตอนนี้", T.lampsOn + " ดวง", "จาก " + T.online + " ดวงที่ออนไลน์", "power") +
          H.stat("กำลังไฟรวม", T.powerKw + " kW", "สูงสุดวันนี้ 3.1 kW", "zap") +
          H.stat("พลังงานวันนี้", T.energyToday + " kWh", "งบเดือนนี้ใช้ไป 62%", "budget") + "</div>" +
        '<div class="grid g-3" style="margin-top:16px">' +
          H.card("สถานะโคมบนแผนที่", "กดจุดเพื่อดูรายละเอียดและสั่งงาน", H.map({ h: 380 }), { cls: "span-2" }) +
          H.card("ต้องดูแล" + H.chg("merge", "รวม Lamp faults + Peak load"), T.offline + T.fault + " รายการ", attentionList(), { actions: H.btn("ดูทั้งหมด", { v: "ghost", size: "sm" }) }) + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' +
          H.card("กำลังไฟ 24 ชม.", "รวมทุกโซนในขอบเขตที่เลือก", H.tabs([{ label: "กำลังไฟ", body: H.lineChart(M.hours.map(function (h) { return h.total; }), { labels: M.hours.map(function (h) { return h.h + ":00"; }), every: 4, aria: "กำลังไฟรายชั่วโมง" }) }, { label: "แรงดัน", body: '<p class="muted small">กราฟแรงดันจะแสดงที่นี่</p>' }, { label: "PF", body: '<p class="muted small">กราฟ PF จะแสดงที่นี่</p>' }], { aria: "ค่าทางไฟฟ้า" }), { chg: H.chg("merge", "รวมกราฟ Power demand + Electrical quality") }) +
          H.card("งบพลังงาน 12 เดือน", '<span class="row" style="gap:12px"><span class="row" style="gap:4px"><svg width="10" height="10"><rect width="10" height="10" rx="2" fill="var(--chart-1)"/></svg>เป้า</span><span class="row" style="gap:4px"><svg width="10" height="10"><rect width="10" height="10" rx="2" fill="var(--chart-3)"/></svg>ใช้จริง</span></span>', H.barChart(M.budget.map(function (b) { return { label: b.month, a: b.target, b: b.actual }; }), { pair: true, aria: "งบเทียบใช้จริง" })) + "</div>" +
        '<div style="margin-top:16px">' + H.card("สรุปตามโซน" + H.chg("merge", "รวม Zone summary + Avg load + Data quality"), "กดหัวคอลัมน์เพื่อเรียง", zoneTable(true)) + "</div>";
    },
    tasks: [["0", "ค่าสด W · A · V · PF ของโคม", "กดหมุดบนแผนที่ → popup"], ["8", "สั่งงานจากหมุด: เปิด/ปิด/หรี่ + kWh วันนี้ + สถานะคำสั่ง · ไม่มีสิทธิ์ = ไม่มีปุ่ม · ตู้ = ไม่มีปุ่ม", "กดหมุด (หมุดสี่เหลี่ยม = ตู้) · ลองเปลี่ยนบทบาทเป็น Viewer บนแถบบน"], ["4", "หรี่ต่ำกว่าประมาณ 10% ถูกปฏิเสธ", "popup → เลื่อนไปที่ 5% แล้วกด 'หรี่ตามค่า'"], ["ชุดเดโม", "โคมจริง 3 ดวงแยกจาก sim", "หมุดมีวงล้อม + ป้าย 'โคมจริง' ใน popup"], ["10", "ดูข้อมูลย้อนหลังหลายเดือน", "ตัวเลือกช่วงเวลา + กราฟงบ 12 เดือน"], ["11", "มือถือ 360px ไม่เลื่อนข้าง ปุ่ม ≥ 44px · บทบาทเดโม", "ย่อจอ · ตัวเลือกบทบาทบนแถบบน"]],
    reasons: [
      ["หัวหน้า + ตัวกรอง", "merge", "เดิมหัวหน้า แถบเวลา และฟอร์มตัวกรอง 7 ช่องกินพื้นที่บนสุดเกือบครึ่งจอ ย้ายเหลือ 2 ตัวกรองที่ใช้บ่อย (ช่วงเวลา, โซน) ไว้บนหัว ตัวเลือกอื่นอยู่ในหน้าแผนที่/รายงาน"],
      ["ปุ่ม Map / Devices / Reports", "cut", "ซ้ำกับ sidebar ที่อยู่ข้างๆ ตลอด เหลือปุ่มหลักเดียว 'เปิดแผนที่' เพราะเป็นงานต่อที่ทำบ่อยที่สุด"],
      ["CSV / PDF / รีเฟรช", "move", "ใช้นานๆ ครั้ง ย้ายเข้า Dropdown 'เพิ่มเติม' ลดปุ่มบนจอจาก 6 เหลือ 2"],
      ["การ์ดสถิติ 5 ใบ", "merge", "รวมออนไลน์/ออฟไลน์เป็นใบเดียว 'ทำงานปกติ x/y' แล้วเพิ่ม 'เปิดอยู่ตอนนี้' ซึ่งเป็นคำถามแรกตอนเดโมเปิด-ปิดไฟ"],
      ["แผนที่", "keep", "ยังเป็นส่วนสำคัญที่สุด แต่ย่อเป็น 2/3 ความกว้าง เพื่อให้รายการ 'ต้องดูแล' อยู่ข้างกันในจอแรก"],
      ["Lamp faults + Peak load", "merge", "รวมเป็นรายการ 'ต้องดูแล' เรียงตามความรุนแรง (ขัดข้อง > ออฟไลน์) เจ้าหน้าที่เห็นงานที่ต้องทำโดยไม่ต้องเลื่อน"],
      ["Power demand + Electrical quality", "merge", "เป็นกราฟเวลาเหมือนกัน รวมเป็นการ์ดเดียวแล้วสลับค่าด้วย Tabs ลดจาก 2 การ์ดใหญ่เหลือ 1"],
      ["Notification and response statistics", "cut", "การแจ้งเตือน/Work Order ไม่อยู่ใน 11 ฟีเจอร์ Slice 1 ซ่อนไว้ก่อน เพื่อไม่ให้กรรมการเห็นกล่องว่าง"],
      ["Zone summary + Avg load + Data quality", "merge", "ทั้ง 3 ส่วนเป็นข้อมูลต่อโซน รวมเป็นตารางเดียวที่เรียงได้ อ่านเทียบในแถวเดียวกันง่ายกว่ากราฟแท่ง 2 ชุด"],
      ["สีสถานะ", "keep", "โทนขาวดำ จึงแยกสถานะด้วยรูปแบบ: จุดทึบ = เปิด, เทา = ปิด, เส้นประ = ออฟไลน์, วงประ = ขัดข้อง ช่วยคนตาบอดสีและพิมพ์ขาวดำได้"]
    ]
  };
  function faultList() {
    return '<div class="list">' + M.devices.filter(function (d) { return d.state !== "online"; }).slice(0, 5).map(function (d) {
      return '<div class="list-row"><span class="mono">' + d.id + '</span><span class="muted small" style="flex:1">' + d.zone + "</span>" + H.status(d.state) + "</div>";
    }).join("") + "</div>";
  }
  function peakList() {
    return '<ol class="list" style="margin:0;padding:0;list-style:none">' + M.devices.slice().sort(function (a, b) { return b.power - a.power; }).slice(0, 5).map(function (d, i) {
      return '<li class="list-row"><span class="muted tabular">' + (i + 1) + '</span><span class="mono" style="flex:1">' + d.id + '</span><span class="tabular">' + d.power + " W</span></li>";
    }).join("") + "</ol>";
  }
  function attentionList() {
    var rows = M.devices.filter(function (d) { return d.state !== "online"; }).sort(function (a, b) { return a.state === "fault" ? -1 : b.state === "fault" ? 1 : 0; }).slice(0, 7);
    return '<div class="list">' + rows.map(function (d) {
      return '<div class="list-row"><div style="flex:1;min-width:0"><div class="mono">' + d.id + '</div><div class="muted small">' + d.zone + " · " + d.lastSeen + "</div></div>" + H.status(d.state) + H.rowMenu() + "</div>";
    }).join("") + "</div>";
  }
  function zoneTable(full) {
    var cols = [{ key: "zone", label: "โซน", sort: true }, { key: "lamps", label: "โคม", sort: true, num: true }, { key: "energy", label: "พลังงาน (kWh)", sort: true, num: true }, { key: "average", label: "โหลดเฉลี่ย (W)", sort: true, num: true }, { key: "pf", label: "PF เฉลี่ย", sort: true, num: true }, { key: "peak", label: "สูงสุด (W)", sort: true, num: true }];
    if (full) cols.push({ key: "coverage", label: "ข้อมูลครบ", sort: true, render: function (r) { return '<div class="row" style="gap:8px;flex-wrap:nowrap"><div class="progress" style="width:80px"><i style="width:' + r.coverage + '%"></i></div><span class="tabular small">' + r.coverage + "%</span></div>"; } });
    else cols.push({ key: "coverage", label: "Coverage", sort: true, num: true });
    return H.table(cols, M.zoneRows);
  }

  /* ================= Map ================= */
  PAGES.map = {
    summary: "แผนที่เต็มพื้นที่ ตัวกรองยุบเป็นแถบเดียว ตารางรายการย้ายไปเป็นแท็บ เพื่อให้แผนที่เป็นพระเอกของหน้าจริงๆ",
    shadcn: ["Input", "Select", "Toggle Group", "Button", "Tooltip", "Card", "Badge", "Tabs", "Table", "Dropdown Menu", "Sheet"],
    old: function () {
      return oldHeader("Map & Floor-plan Workspace", []) + '<p class="muted" style="margin:-8px 0 16px">Marker state, active alerts, and device context stay in one backend-driven workspace.</p>' +
        H.card("Scoped Filters", "", '<div class="filter-grid">' + H.field("Search / device_id", H.input("")) + H.field("Account scope", H.select(["ทั้งหมด"])) + H.field("Zone", H.select(["ทุกโซน"].concat(M.zones))) + H.field("Floor / Layout", H.select(["ทั้งหมด"])) + H.field("Device Set", H.select(["ทั้งหมด"].concat(M.lots))) + H.field("Connection", H.select(["ทั้งหมด", "ออนไลน์", "ออฟไลน์"])) + H.field("Marker", H.select(["ทั้งหมด"])) + H.btn("Apply", {}) + "</div>") +
        '<div class="grid g-3" style="margin-top:16px">' + H.card("Live Map Canvas", "", H.map({ h: 420 }), { cls: "span-2", actions: H.iconBtn("layers", "Map display settings") }) +
        '<div class="stack">' + H.card("Legend", "", '<div class="list small"><div class="list-row">' + H.status("on") + "</div><div class=\"list-row\">" + H.status("offline") + "</div><div class=\"list-row\">" + H.status("fault") + "</div></div>") + H.card("Active Alert Rail", "", faultList()) + "</div></div>" +
        '<div style="margin-top:16px">' + H.card("Marker / Lamp / Online / Zone / Tag / device_id Rows", "", H.table([lampCol, { key: "node", label: "Device Model" }, { key: "zone", label: "Zone / Tag" }, { key: "x", label: "Location", render: function (r) { return r.x.toFixed(4) + ", " + r.y.toFixed(4); } }, stateCol, { key: "customer", label: "Customer" }, menuCol], deviceRows(), { pager: true, pageSize: 8 })) + "</div>";
    },
    new: function () {
      return header("แผนที่", T.total + " ดวง · " + M.zones.length + " โซน", H.btn("ส่งออก", { v: "outline", icon: "download" }) + H.btn("สั่งงานที่เลือก", { icon: "power", attrs: 'data-confirm data-perm="operate"' })) +
        '<div class="filterbar" style="margin-bottom:12px">' + H.search("ค้นหา Lamp ID หรือ Node") + H.select(["ทุกโซน"].concat(M.zones), { aria: "โซน" }) + H.select(["ทุก Lot"].concat(M.lots), { aria: "Lot" }) + H.toggleGroup(["ทั้งหมด", "ออนไลน์", "ออฟไลน์", "ขัดข้อง"]) + realSelect() +
          H.btn("ตัวกรองอื่น", { v: "ghost", size: "sm", icon: "filter" }) + H.chg("merge", "รวมฟอร์มตัวกรอง 7 ช่อง") +
          '<label class="row small muted" style="gap:8px;margin-left:auto"><label class="switch"><input type="checkbox" data-map-error-toggle aria-label="จำลอง key แผนที่ผิด"><span></span></label>จำลอง: key แผนที่ผิด' + H.chg("add", "Task 7") + "</label></div>" +
        H.tabs([
          { label: H.icon("map") + "แผนที่", body: '<div class="grid g-3"><div class="span-2">' + H.map({ h: 520 }) + "</div>" + H.card("โคมที่เลือก" + H.chg("add", "แผงรายละเอียดข้างแผนที่"), (function (d) { return d.id + " · " + d.zone; })(M.devices.filter(function (x) { return x.state === "online" && x.on; })[0]), selectedLamp()) + "</div>" },
          { label: "รายการ <small>" + T.total + "</small>", body: H.table([{ key: "_c", label: '<input type="checkbox" class="checkbox" aria-label="เลือกทั้งหมด">', render: function () { return '<input type="checkbox" class="checkbox" aria-label="เลือก">'; } }, realLampCol, { key: "zone", label: "โซน", sort: true }, { key: "tag", label: "Tag" }, stateCol, lightCol, { key: "power", label: "W", sort: true, num: true }, { key: "current", label: "A", sort: true, num: true }, { key: "lastSeen", label: "ล่าสุด" }, menuCol], deviceRows(), { pager: true, pageSize: 10 }) }
        ], { aria: "มุมมอง" });
    },
    tasks: [["0", "ค่าสด W · A · V · PF", "แผงโคมที่เลือก + คอลัมน์ W/A ในแท็บรายการ"], ["7", "key แผนที่ผิดต้องแจ้ง ไม่สลับผู้ให้บริการ", "สวิตช์ 'จำลอง: key แผนที่ผิด' ในแถบตัวกรอง"], ["8", "สั่งงานจากหมุด + kWh วันนี้ + สถานะคำสั่ง", "กดหมุด หรือใช้แผงด้านขวา"], ["11", "ซ่อนปุ่มตามสิทธิ์", "บทบาท Viewer"]],
    reasons: [
      ["ฟอร์มตัวกรอง 7 ช่อง", "merge", "เหลือค้นหา + โซน + Lot + ปุ่มสถานะ ส่วน Floor/Marker/Account ย้ายเข้า 'ตัวกรองอื่น' เพราะลูกค้า 1 รายส่วนใหญ่มีบัญชีเดียวและไม่มีผังชั้น"],
      ["Connection select", "move", "เปลี่ยนเป็น Toggle Group กดครั้งเดียวเห็นผล ไม่ต้องกด Apply"],
      ["Legend + Alert Rail (คอลัมน์ขวา)", "merge", "Legend ย้ายไปมุมแผนที่ ส่วน Alert Rail อยู่ในหน้า Dashboard แล้ว พื้นที่ขวาใช้เป็นแผง 'โคมที่เลือก' แทน"],
      ["แผงโคมที่เลือก", "add", "เดิมต้องเปิดลิ้นชักทับแผนที่ ทำให้มองไม่เห็นตำแหน่ง แผงข้างแผนที่ให้เห็นค่าสด และสั่ง เปิด/ปิด/หรี่ ได้ทันที"],
      ["ตารางใต้แผนที่", "move", "ย้ายเป็นแท็บ 'รายการ' แผนที่จึงสูงขึ้นเกือบเท่าจอ ตารางเพิ่ม checkbox เพื่อเลือกหลายดวงแล้วสั่งงานพร้อมกัน"],
      ["Location (lat,lng)", "cut", "ตัวเลขพิกัดอ่านไม่ออกสำหรับเจ้าหน้าที่ ดูจากแผนที่แทน เก็บไว้ในหน้ารายละเอียดโคม"]
    ]
  };
  function selectedLamp() {
    var d = M.devices.filter(function (x) { return x.state === "online" && x.on; })[0];
    return H.pinCard(d);
  }


  /* ================= Devices ================= */
  PAGES.devices = {
    summary: "ตารางอุปกรณ์เป็นศูนย์กลาง คอลัมน์เหลือที่ใช้ตัดสินใจ ส่วนข้อมูลเทคนิค (IMEI, Node, SIM) อยู่ในเมนูแถวหรือคอลัมน์ที่เลือกเปิดได้",
    shadcn: ["Data Table", "Input", "Select", "Toggle Group", "Badge", "Dropdown Menu", "Pagination", "Dialog", "Tabs", "Button"],
    old: function () {
      return oldHeader("Device List", ["Scan QR", "Inventory", "Placement map", "Faults"]) +
        H.card("Device inventory", "", '<div class="filter-grid">' + H.field("Account Scope", H.select(["ทั้งหมด"])) + H.field("Search value", H.input("")) + H.field("Search by", H.select(["Lamp ID", "Node ID", "IMEI"])) + H.field("SIM expiry from", H.input("", { type: "date" })) + H.field("SIM expiry to", H.input("", { type: "date" })) + H.field("Connectivity", H.select(["ทั้งหมด"])) + H.field("DeviceSet", H.select(["ทั้งหมด"].concat(M.lots))) + H.btn("Filters", { icon: "filter" }) + "</div>") +
        '<div style="margin-top:16px">' + H.card("", "", H.table([{ key: "customer", label: "Owner / Customer" }, lampCol, { key: "node", label: "Node ID" }, { key: "imei", label: "Module IMEI", render: function (r) { return '<span class="mono">' + r.imei + "</span>"; } }, { key: "sim", label: "SIM Expiry" }, { key: "dim", label: "DIM", num: true }, stateCol, { key: "zone", label: "Zone / Tag", render: function (r) { return r.zone + " / " + r.tag; } }, { key: "x", label: "Location", render: function (r) { return r.x.toFixed(3) + ", " + r.y.toFixed(3); } }, { key: "_d", label: "Diagnosis", render: function () { return H.btn("Open", { v: "link" }); } }, menuCol], deviceRows(), { pager: true, pageSize: 8 })) + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("Device locations", "", H.map({ h: 240, tools: false })) + H.card("Open diagnosis & faults", "", faultList()) + "</div>";
    },
    new: function () {
      return header("อุปกรณ์", T.total + " ดวง · " + T.online + " ออนไลน์", moreMenu([["download", "ส่งออก CSV"], ["map", "ดูตำแหน่งบนแผนที่"]]) + H.btn("สแกน QR", { v: "outline", icon: "qr", attrs: 'data-open-sheet="qr-dialog"' }) + H.btn("เพิ่มอุปกรณ์", { icon: "plus", attrs: 'data-perm="admin"' })) +
        '<div class="grid g-4" style="margin-bottom:16px">' + H.stat("ทั้งหมด", T.total) + H.stat("ออนไลน์", T.online) + H.stat("ออฟไลน์", T.offline) + H.stat("ขัดข้อง" + H.chg("add", "สรุปจำนวนบนหัวตาราง"), T.fault) + "</div>" +
        '<div class="filterbar" style="margin-bottom:12px">' + H.search("ค้นหา Lamp ID, Node ID หรือ IMEI") + H.select(["ทุกโซน"].concat(M.zones), { aria: "โซน" }) + H.select(["ทุก Lot"].concat(M.lots), { aria: "Lot" }) + H.toggleGroup(["ทั้งหมด", "ออนไลน์", "ออฟไลน์", "ขัดข้อง"]) + realSelect() +
          '<div class="dropdown"><button type="button" class="btn btn-outline btn-sm" data-dropdown aria-haspopup="menu" aria-expanded="false">' + H.icon("layers") + '<span>คอลัมน์</span></button><div class="menu" role="menu" hidden><div class="menu-label">แสดงคอลัมน์</div>' + [["node", "Node ID"], ["imei", "IMEI"], ["sim", "SIM หมดอายุ"], ["lot", "Lot"]].map(function (c) { return '<label class="menu-item"><input type="checkbox" class="checkbox" data-col-toggle="' + c[0] + '"> ' + c[1] + "</label>"; }).join("") + "</div></div>" + "</div>" +
        H.table([{ key: "_c", label: '<input type="checkbox" class="checkbox" aria-label="เลือกทั้งหมด">', render: function () { return '<input type="checkbox" class="checkbox" aria-label="เลือก">'; } }, realLampCol, { key: "zone", label: "โซน / Tag", sort: true, render: function (r) { return r.zone + ' <span class="muted small">· ' + r.tag + "</span>"; } }, stateCol, lightCol, { key: "power", label: "กำลังไฟ", sort: true, num: true, render: function (r) { return r.power ? r.power + " W" : "—"; } }, { key: "current", label: "กระแส" + H.chg("add", "Task 0"), sort: true, num: true, render: function (r) { return r.current ? r.current.toFixed(2) + " A" : "—"; } }, { key: "voltage", label: "แรงดัน", sort: true, num: true, render: function (r) { return r.voltage ? r.voltage + " V" : "—"; } }, { key: "kwhToday", label: "kWh วันนี้", sort: true, num: true, render: function (r) { return r.kwhToday ? r.kwhToday : "—"; } }, { key: "lastSeen", label: "ล่าสุด" }, { key: "node", label: "Node ID", hide: true }, { key: "imei", label: "IMEI", hide: true, render: function (r) { return '<span class="mono">' + r.imei + "</span>"; } }, { key: "sim", label: "SIM หมดอายุ", hide: true }, { key: "lot", label: "Lot", hide: true }, menuCol], deviceRows(), { pager: true, pageSize: 10 }) +
        '<div class="dialog" id="qr-dialog" role="dialog" aria-modal="true" aria-labelledby="qr-title" hidden><h2 class="dialog-title" id="qr-title">สแกน QR บนเสาไฟ</h2><p class="dialog-desc">เปิดกล้องแล้วเล็งที่ QR เพื่อเปิดหน้าโคมนั้นทันที</p><div class="skeleton" style="height:200px;margin-top:16px"></div><div class="dialog-footer"><button class="btn btn-outline" data-close>ปิด</button><button class="btn" data-close data-toast="จำลอง: เปิดกล้อง">เปิดกล้อง</button></div></div>';
    },
    tasks: [["0", "ค่าสด W · A · V และ kWh วันนี้", "คอลัมน์ในตาราง"], ["11", "เพิ่มอุปกรณ์เฉพาะ Admin", "ปุ่ม 'เพิ่มอุปกรณ์' หายเมื่อเป็น Operator/Viewer"]],
    reasons: [
      ["ปุ่มหัว 4 ปุ่ม", "merge", "Inventory/Placement map/Faults ซ้ำกับเมนูหรือหน้าอื่น เหลือ 'สแกน QR' (งานภาคสนาม) และ 'เพิ่มอุปกรณ์' (ปุ่มหลัก)"],
      ["การ์ดจำนวน", "add", "เห็นสัดส่วนสถานะก่อนเริ่มกรอง ตอบคำถาม 'เสียกี่ดวง' ได้ทันที"],
      ["ฟอร์มค้นหา 8 ช่อง", "merge", "ช่องค้นหาเดียวค้นได้ทั้ง Lamp ID/Node/IMEI ไม่ต้องเลือก 'Search by' ส่วน SIM expiry ย้ายไปหน้ารายงาน"],
      ["คอลัมน์ IMEI, Node, SIM, Location", "cut", "ใช้ตอนติดตั้ง ไม่ใช่งานประจำวัน ซ่อนไว้ในเมนู 'คอลัมน์' เปิดเองได้ ตารางจึงไม่ต้องเลื่อนข้างบนจอโน้ตบุ๊ก"],
      ["คอลัมน์กำลังไฟ", "add", "ค่าที่ใช้ดูว่าโคมทำงานจริงไหม (เปิดอยู่แต่ 0 W = เสีย)"],
      ["Checkbox เลือกหลายแถว", "add", "เลือกหลายดวงแล้วสั่งงาน/ส่งออกพร้อมกัน"],
      ["แผนที่ + Faults ใต้ตาราง", "cut", "ซ้ำกับหน้าแผนที่และ Dashboard ใช้เมนู 'ดูบนแผนที่' ในแถวแทน"],
      ["Scan QR", "keep", "ทำเป็น Dialog ของ shadcn ปิดด้วย Esc ได้ และคืนโฟกัสให้ปุ่มเดิม"]
    ],
    after: null
  };

  /* ================= Remote ================= */
  PAGES.remote = {
    summary: "แยกให้ชัดว่า 'สั่งใคร' (เลือกกลุ่มหรือดวง) → 'สั่งอะไร' → 'ผลเป็นอย่างไร' และยืนยันก่อนส่งทุกครั้ง",
    shadcn: ["Card", "Select", "Toggle Group", "Slider", "Button", "Alert Dialog", "Table", "Tabs", "Badge"],
    old: function () {
      return oldHeader("Remote", []) +
        H.card("Scoped Filters", "", '<div class="filter-grid">' + H.field("Search", H.input("")) + H.field("Account scope", H.select(["ทั้งหมด"])) + H.field("Zone", H.select(["ทุกโซน"].concat(M.zones))) + H.field("Tag", H.select(["ทุก Tag"].concat(M.tags))) + H.field("Connection", H.select(["ทั้งหมด"])) + H.field("Marker", H.select(["ทั้งหมด"])) + H.btn("Apply", {}) + "</div>") +
        '<div style="margin-top:16px">' + H.card("Zone / Tag Group Command", "", '<div class="filter-grid">' + H.field("Zone or tag", H.select(M.zones)) + H.field("Command", H.select(["ON", "OFF", "DIM"])) + H.btn("Send", {}) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Scoped Devices", "", H.table([lampCol, { key: "customer", label: "Customer" }, { key: "zone", label: "Zone / Tag" }, stateCol, lightCol, { key: "_a", label: "Action", render: function () { return '<div class="row">' + H.btn("ON", { v: "outline", size: "xs" }) + H.btn("OFF", { v: "outline", size: "xs" }) + H.btn("DIM", { v: "outline", size: "xs" }) + "</div>"; } }], deviceRows(), { pager: true, pageSize: 6 })) + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("Recent Command Submissions", "", cmdTable(false)) + H.card("Failed Command Review", "", cmdTable(false, true)) + "</div>";
    },
    new: function () {
      var z = M.zones[0], zs = M.devices.filter(function (d) { return d.zone === z && d.kind !== "cabinet"; });
      var on = zs.filter(function (d) { return d.state === "online"; }).length;
      return header("สั่งงานระยะไกล", "สถานะคำสั่งเปลี่ยนตามที่โคมตอบกลับ", "") +
        '<div class="alert" data-perm-viewer style="margin-bottom:16px">' + H.icon("eye") + '<div class="alert-title">บทบาท Viewer ดูผลได้อย่างเดียว</div><div class="alert-desc">ส่วนสั่งงานถูกซ่อนตามสิทธิ์</div></div>' +
        '<div class="grid g-3" data-perm="operate">' +
          H.card("1 · เลือกเป้าหมาย" + H.chg("merge", "รวมตัวกรอง + Group Command"), "", '<div class="stack">' + H.toggleGroup(["โซน", "Tag", "รายดวง"]) + H.field("โซน", H.select(M.zones)) + '<div class="alert">' + H.icon("info") + '<div class="alert-title">' + zs.length + ' ดวงในโซนนี้</div><div class="alert-desc">ออนไลน์ ' + on + " · ออฟไลน์/ขัดข้อง " + (zs.length - on) + " (จะไม่ได้รับคำสั่ง)</div></div></div>") +
          H.card("2 · เลือกคำสั่ง" + H.chg("add", "Task 4"), "หรี่ได้ต่ำสุดประมาณ 10% · 0% = ปิด", '<div class="stack" data-dim-box>' + H.toggleGroup(["เปิด", "ปิด", "หรี่แสง"], 2) +
            '<div><div class="row" style="justify-content:space-between"><span class="label" style="margin:0">ความสว่าง</span><output class="tabular" data-dim-out>20%</output></div><input type="range" class="slider" min="0" max="100" step="5" value="20" data-dim-slider aria-label="ความสว่างของกลุ่ม"><p class="muted small">0% = ปิด · หรี่ได้ต่ำสุดประมาณ 10% ดวงที่หรี่ไม่ถึงจะถูกข้าม</p></div>' +
            '<div data-dim-warn data-zone="' + z + '"></div></div>') +
          H.card("3 · ยืนยัน" + H.chg("add", "ยืนยันก่อนส่ง"), "", '<div class="stack"><p class="muted small">สั่งกลุ่ม → โซน ' + z + " (" + on + ' ดวงที่ออนไลน์)</p>' + H.btn("ส่งคำสั่ง", { icon: "power", attrs: "data-confirm" }) + '<p class="muted small">หลังกดยืนยัน ติดตามสถานะในตารางด้านล่าง</p></div>') +
        "</div>" +
        '<div style="margin-top:16px">' + H.card("ผลการสั่งงาน" + H.chg("add", "Task 1–3 สถานะจริง"), "รับคำสั่ง → ส่งถึงโคม → โคมยืนยัน · หรือ หมดเวลา / ส่งไม่สำเร็จ", H.tabs([
          { label: "ล่าสุด", body: cmdTable(true) },
          { label: "ไม่สำเร็จ <small>" + failedCount() + "</small>", body: cmdTable(true, true) },
          { label: "สั่งรายดวง" + H.chg("move", "ตารางอุปกรณ์ย้ายมาเป็นแท็บ"), body: realSelect() + H.table([realLampCol, { key: "zone", label: "โซน" }, { key: "model", label: "รุ่น", render: function (r) { return r.kind === "cabinet" ? "ตู้ควบคุม" : r.model + '<div class="muted small">ต่ำสุด ' + r.minDim + "%</div>"; } }, stateCol, lightCol, { key: "_a", label: "สั่งงาน", render: function (r) { return r.kind === "cabinet" ? '<span class="muted small">ตู้ไม่มีปุ่มสั่งงาน</span>' : r.state === "online" ? '<div class="row" data-perm="operate">' + H.btn("เปิด", { v: "outline", size: "xs", attrs: "data-confirm" }) + H.btn("ปิด", { v: "outline", size: "xs", attrs: "data-confirm" }) + "</div>" : '<span class="muted small">สั่งไม่ได้ขณะออฟไลน์</span>'; } }], deviceRows(), { pager: true, pageSize: 6 }) }
        ], { aria: "ผลการสั่งงาน" }) + '<div style="margin-top:12px">' + H.cmdLegend() + "</div>") + "</div>";
    },
    after: primeDim,
    tasks: [["1–3", "สถานะคำสั่ง: รับคำสั่ง → ส่งถึงโคม → โคมยืนยัน / หมดเวลา / ส่งไม่สำเร็จ", "ตาราง 'ผลการสั่งงาน' + คำอธิบายสถานะ"], ["4", "หรี่กลุ่ม: ข้ามดวงที่หรี่ไม่ถึง (ต่ำสุดประมาณ 10%) พร้อมแจ้ง ไม่ปฏิเสธทั้งกลุ่ม · รายดวงต่ำกว่าขั้นต่ำถูกปฏิเสธ", "ขั้น 2 เลื่อน slider ไปที่ 5% · แถว 'ปฏิเสธ' ในตาราง"], ["11", "Viewer ไม่มีส่วนสั่งงาน", "บทบาท Viewer"]],
    reasons: [
      ["สถานะคำสั่ง 5 แบบ", "add", "เดิมเห็นแค่สำเร็จ/ล้มเหลว ตอนนี้ตรงกับระบบ (Task 1–3): รับคำสั่ง, ส่งถึงโคม, โคมยืนยัน, หมดเวลา, ส่งไม่สำเร็จ ผู้ใช้รู้ว่าค้างอยู่ขั้นไหน"],
      ["เตือนดวงที่จะถูกข้าม", "add", "Task 4: หรี่กลุ่มต่ำกว่าที่โคมหรี่ได้ (ประมาณ 10%) ระบบข้ามเฉพาะดวงนั้น บอกล่วงหน้าว่ากี่ดวงจะถูกข้าม ผลในตารางเป็น 'สำเร็จบางส่วน'"],
      ["ตัวกรอง + Group Command", "merge", "เดิมต้องกรองในการ์ดหนึ่ง แล้วเลือกโซนซ้ำอีกการ์ด รวมเป็นขั้น '1 เลือกเป้าหมาย' ที่บอกจำนวนดวงที่จะได้รับคำสั่งทันที"],
      ["Select คำสั่ง ON/OFF/DIM", "move", "เปลี่ยนเป็น Toggle Group + Slider เห็นค่าหรี่แสงก่อนส่ง เดิม DIM ไม่มีที่ใส่เปอร์เซ็นต์ให้เห็นชัด"],
      ["ขั้นยืนยัน + Alert Dialog", "add", "คำสั่งกลุ่มกระทบโคมหลายดวง ต้องเห็นสรุปและกดยืนยันก่อน ป้องกันกดพลาดตอนเดโม"],
      ["แจ้งดวงที่ออฟไลน์", "add", "บอกล่วงหน้าว่ากี่ดวงจะไม่ได้รับคำสั่ง จะได้ไม่เข้าใจผิดว่าระบบเสีย"],
      ["ตาราง Scoped Devices", "move", "ย้ายเป็นแท็บ 'สั่งรายดวง' ปุ่มสั่งงานปิดไว้เมื่อโคมออฟไลน์ พร้อมข้อความบอกเหตุผล"],
      ["Recent + Failed (2 การ์ด)", "merge", "ตารางคอลัมน์เดียวกัน รวมเป็น Tabs 'ล่าสุด/ล้มเหลว' พร้อมตัวเลขจำนวนที่ล้มเหลวบนแท็บ"]
    ]
  };
  function cmdTable(withSource, failedOnly) {
    var bad = ["failed", "expired", "rejected", "partial"];
    var rows = M.commands.filter(function (c) { return !failedOnly || bad.indexOf(c.state) >= 0; });
    var cols = [{ key: "when", label: "เวลา" }, { key: "device", label: "เป้าหมาย" }, { key: "cmd", label: "คำสั่ง" }];
    if (withSource) cols.push({ key: "source", label: "ที่มา" });
    cols.push({ key: "state", label: "สถานะคำสั่ง", render: function (r) { return H.cmd(r.state, r.detail); } });
    if (failedOnly || withSource) cols.push({ key: "actor", label: "ผู้สั่ง" });
    return H.table(cols, rows);
  }
  function failedCount() { return M.commands.filter(function (c) { return ["failed", "expired", "rejected", "partial"].indexOf(c.state) >= 0; }).length; }
  function primeDim() { setTimeout(function () { document.querySelectorAll("[data-dim-box] [data-dim-slider]").forEach(function (x) { x.dispatchEvent(new Event("input", { bubbles: true })); }); }, 0); }


  /* ================= Zones & Control ================= */
  PAGES["zones-control"] = {
    summary: "หน้าเดิมรวม 4 งานไว้ยาวต่อกัน (รายการโซน, กำหนดโคม, ตารางเวลา, รายงานคำสั่ง) แยกเป็น Tabs ตามงาน และให้รายการโซนอยู่ซ้ายตลอด",
    shadcn: ["Card", "Tabs", "Table", "Select", "Switch", "Input", "Dialog", "Button", "Badge", "Dropdown Menu"],
    old: function () {
      return oldHeader("Zone & Tag Management", []) +
        H.card("Zone & Tag management", "", H.field("Customer scope", H.select(["เทศบาลตัวอย่าง"]))) +
        '<div style="margin-top:16px">' + H.card("Zone catalog", "", '<div class="grid g-3">' + M.zoneRows.map(function (z) { return '<div class="card"><div class="card-content"><div class="h3">' + z.zone + '</div><div class="muted small">' + z.lamps + " ดวง</div></div></div>"; }).join("") + "</div>") + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("Energy use by Zone", "", H.barList(M.zoneRows.map(function (z) { return { label: z.zone, v: z.energy }; }), "kWh")) + H.card("Energy use by Tag", "", H.barList(M.tags.map(function (t, i) { return { label: t, v: 40 + i * 13 }; }), "kWh")) + "</div>" +
        '<div style="margin-top:16px">' + H.card("Assign installed Lamp IDs", "", H.table([lampCol, { key: "node", label: "Mapped Node" }, { key: "lot", label: "Lot" }, { key: "zone", label: "Current assignment" }, { key: "_s", label: "Assign Zone / Tag", render: function () { return H.select(M.zones, { cls: "input-sm", aria: "โซน" }); } }], deviceRows().slice(0, 6)) + '<div class="row" style="margin-top:12px">' + H.btn("Clear", { v: "outline" }) + H.btn("Save", {}) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Control & schedules", "", '<div class="row">' + H.btn("Save default", {}) + H.btn("Clear customer default", { v: "outline" }) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Command report", "", cmdTable(true)) + "</div>";
    },
    new: function () {
      return header("โซนและการควบคุม", M.zones.length + " โซน · " + M.tags.length + " Tag", H.btn("เพิ่ม Tag", { v: "outline", icon: "plus" }) + H.btn("สร้างโซน", { icon: "plus", attrs: 'data-open-sheet="zone-dialog"' })) +
        '<div class="grid g-side">' +
          H.card("โซน" + H.chg("move", "รายการโซนอยู่ซ้ายตลอด"), "", H.search("ค้นหาโซน") + '<div class="list rail-list" style="margin-top:8px">' + M.zoneRows.map(function (z, i) {
            return '<a href="#" class="list-row" data-zone-pick="' + z.zone + '" data-lamps="' + z.lamps + '" style="padding:10px;border-radius:6px;' + (i === 0 ? "background:var(--accent)" : "") + '"' + (i === 0 ? ' aria-current="true"' : "") + '><div style="flex:1"><div style="font-weight:500">' + z.zone + '</div><div class="muted small">' + z.lamps + " ดวง · " + z.energy + ' kWh</div></div>' + H.icon("chevronR", "icon-sm") + "</a>";
          }).join("") + "</div>") +
          '<div class="stack"><div class="card"><div class="card-content row" style="justify-content:space-between"><div><div class="h3">ถนนสายหลัก</div><div class="muted small">' + M.zoneRows[0].lamps + ' ดวง · 3 Tag · ตารางเวลา: เปิด 18:00 ปิด 06:00</div></div><div class="row">' + '<span class="row" data-perm="operate">' + H.btn("เปิดทั้งโซน", { v: "outline", size: "sm", attrs: "data-confirm" }) + H.btn("ปิดทั้งโซน", { v: "outline", size: "sm", attrs: "data-confirm" }) + "</span>" + moreMenu([["edit", "แก้ไขโซน"], "-", ["trash", "ลบโซน"]]) + "</div></div>" +
            '<div class="card-content" data-perm="operate" style="padding-top:0"><div class="separator" style="margin-bottom:12px"></div><div class="grid g-2" data-dim-box style="align-items:start"><div><div class="row" style="justify-content:space-between"><span class="label" style="margin:0">หรี่ทั้งโซน' + H.chg("add", "Task 4") + '</span><output class="tabular" data-dim-out>20%</output></div><input type="range" class="slider" min="0" max="100" step="5" value="20" data-dim-slider aria-label="หรี่ทั้งโซน"><div class="row" style="justify-content:space-between"><p class="muted small">0% = ปิด · ต่ำสุดประมาณ 10%</p>' + H.btn("สั่งหรี่", { size: "sm", attrs: "data-confirm" }) + '</div></div><div data-dim-warn data-zone="' + M.zones[0] + '"></div></div></div></div>' +
          H.tabs([
            { label: "โคมในโซน", body: H.table([lampCol, { key: "tag", label: "Tag", render: function (r) { return '<span class="badge badge-secondary">' + r.tag + "</span>"; } }, stateCol, lightCol, { key: "_move", label: "ย้ายไปโซน", render: function () { return H.select(M.zones, { cls: "input-sm", aria: "ย้ายไปโซน" }); } }], deviceRows().filter(function (d) { return d.zone === M.zones[0]; })) + '<div class="row" style="margin-top:12px;justify-content:flex-end">' + H.btn("ล้าง", { v: "outline", size: "sm" }) + H.btn("บันทึกการย้าย", { size: "sm", attrs: 'data-toast="บันทึกแล้ว"' }) + "</div>" },
            { label: "ตารางเวลา" + H.chg("add", "Task 5"), body: scheduleForm() + '<h3 class="h3" style="margin:24px 0 8px">ผลการส่งตามตารางเวลา' + H.chg("add", "Task 5") + '</h3><p class="muted small" style="margin-bottom:8px">แต่ละรอบสร้างคำสั่งไปยังโคม และติดตามสถานะแบบเดียวกับการสั่งเอง</p>' + H.table([{ key: "at", label: "รอบ" }, { key: "action", label: "คำสั่ง" }, { key: "state", label: "สถานะ", render: function (r) { return H.cmd(r.state, r.detail); } }], M.schedules) },
            { label: "พลังงาน", body: '<div class="grid g-2">' + H.card("ตามโซน", "", H.barList(M.zoneRows.map(function (z) { return { label: z.zone, v: z.energy }; }), "kWh")) + H.card("ตาม Tag", "", H.barList(M.tags.map(function (t, i) { return { label: t, v: 40 + i * 13 }; }), "kWh")) + "</div>" },
            { label: "ประวัติคำสั่ง", body: cmdTable(true) + '<div style="margin-top:12px">' + H.cmdLegend() + "</div>" }
          ], { aria: "งานของโซน" }) + "</div></div>" +
        '<div class="dialog" id="zone-dialog" role="dialog" aria-modal="true" aria-labelledby="zd-title" hidden><h2 class="dialog-title" id="zd-title">สร้างโซน</h2><p class="dialog-desc">ตั้งชื่อและพื้นที่ แล้วค่อยย้ายโคมเข้าโซนในแท็บ "โคมในโซน"</p><div class="stack" style="margin-top:16px">' + H.field("ชื่อโซน", H.input("เช่น ถนนสายหลัก")) + H.field("อาคาร / พื้นที่", H.input("")) + H.field("รายละเอียด", '<textarea class="input textarea"></textarea>') + '</div><div class="dialog-footer"><button class="btn btn-outline" data-close>ยกเลิก</button><button class="btn" data-close data-toast="สร้างโซนแล้ว">บันทึกโซน</button></div></div>';
    },
    after: primeDim,
    tasks: [["5", "ตั้งเวลาครั้งเดียวล่วงหน้าไม่กี่นาที แล้วเห็นคำสั่งออกตามเวลา", "แท็บตารางเวลา → การ์ด 'ตั้งเวลาครั้งเดียว' (มีปุ่มข้ามไปถึงเวลาสำหรับซ้อม)"], ["4", "slider หรี่ทั้งโซน + ข้ามดวงต่ำกว่าขั้นต่ำ", "การ์ดหัวโซน"], ["5", "ตารางเวลาออกคำสั่งตรงเวลา + ผลแต่ละรอบ", "แท็บ 'ตารางเวลา'"], ["1–3", "ประวัติคำสั่งของโซนพร้อมสถานะ", "แท็บ 'ประวัติคำสั่ง'"]],
    reasons: [
      ["หรี่ทั้งโซน + เตือนดวงที่ถูกข้าม", "add", "Task 4: slider หรี่ในหน้าโซน บอกขั้นต่ำแต่ละรุ่น และนับล่วงหน้าว่าจะข้ามกี่ดวง"],
      ["ผลการส่งตามตารางเวลา", "add", "Task 5: ตั้งเวลาแล้วต้องรู้ว่ารอบนั้นโคมทำตามจริงไหม แสดงสถานะคำสั่งของแต่ละรอบ"],
      ["Customer scope", "cut", "ลูกค้าเห็นบัญชีตัวเอง ไม่ต้องเลือก (ยังมีให้ Dealer ผ่านตัวเลือกบนหัวระบบ)"],
      ["Zone catalog (การ์ดเรียง)", "move", "เปลี่ยนเป็นรายการด้านซ้ายแบบ master–detail กดโซนแล้วงานทุกอย่างอยู่ขวา ไม่ต้องเลื่อนหาส่วนที่เกี่ยวกับโซนนั้น"],
      ["Assign Lamp IDs", "move", "อยู่ในแท็บ 'โคมในโซน' และกรองเฉพาะโซนที่เลือก เดิมแสดงทุกดวงรวมกันจึงหายาก"],
      ["Control & schedules", "add", "เดิมมีแค่ปุ่ม Save default ไม่เห็นเวลาเปิด-ปิด ทำเป็นฟอร์มตารางเวลาชัดเจน (Task 5) พร้อม Switch ใช้ตามพระอาทิตย์"],
      ["Energy by Zone / Tag", "move", "ย้ายเป็นแท็บ 'พลังงาน' เพราะเป็นข้อมูลอ่าน ไม่ใช่งานตั้งค่า"],
      ["Command report", "move", "แท็บ 'ประวัติคำสั่ง' ของโซนนั้น"],
      ["ปุ่มเปิด/ปิดทั้งโซน", "add", "สั่งงานจากหน้าโซนได้เลยพร้อม Alert Dialog ยืนยัน ไม่ต้องไปหน้า Remote"],
      ["Create Zone / Add Tag (modal)", "keep", "ใช้ Dialog ของ shadcn ปุ่มหลัก 'สร้างโซน' อยู่มุมขวาบนตามแบบหัวหน้าทุกหน้า"]
    ]
  };
  function scheduleForm() {
    return '<div class="stack" style="max-width:560px">' +
      '<div class="row" style="justify-content:space-between"><div><div style="font-weight:500">ใช้เวลาพระอาทิตย์ขึ้น-ตก</div><div class="muted small">เปิดตอนตก 17:52 ปิดตอนขึ้น 06:38</div></div><label class="switch"><input type="checkbox" checked aria-label="ใช้เวลาพระอาทิตย์"><span></span></label></div>' +
      '<div class="separator"></div><div class="grid g-3" style="gap:12px">' + H.field("เปิดเวลา", H.input("", { type: "time", value: "18:00" })) + H.field("หรี่เหลือ 50% เวลา", H.input("", { type: "time", value: "23:00" })) + H.field("ปิดเวลา", H.input("", { type: "time", value: "06:00" })) + "</div>" +
      H.field("วันที่ใช้", H.toggleGroup(["ทุกวัน", "จ–ศ", "ส–อา"])) +
      '<div class="alert">' + H.icon("info") + '<div class="alert-title">ใช้กับ ' + M.zoneRows[0].lamps + ' ดวงในโซนนี้</div><div class="alert-desc">โคมที่ออฟไลน์จะได้รับตารางเมื่อกลับมาออนไลน์</div></div>' +
      '<div class="row" style="justify-content:flex-end">' + H.btn("ยกเลิก", { v: "outline" }) + H.btn("บันทึกตารางเวลา", { attrs: 'data-toast="บันทึกตารางเวลาแล้ว"' }) + "</div></div>" + oneOffForm();
  }
  /* Task 5 demo: one-off run a few minutes ahead, so the committee watches it fire */
  function oneOffForm() {
    var t = new Date(Date.now() + 3 * 60000), hm = String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0");
    var n = M.devices.filter(function (d) { return d.real; }).length;
    return '<div class="card" data-oneoff-box data-lamps="' + M.zoneRows[0].lamps + '" style="margin-top:16px;max-width:560px"><div class="card-content stack">' +
      '<div><h3 class="h3">ตั้งเวลาครั้งเดียว' + H.chg("add", "Task 5 · เดโมต่อหน้า") + '</h3><p class="muted small" style="margin-top:4px">ตั้งล่วงหน้าไม่กี่นาทีแล้วรอดูคำสั่งออกตามเวลา ไม่กระทบตารางประจำ</p></div>' +
      '<div class="grid g-3">' + H.field("เวลา (วันนี้)", '<input type="time" class="input" data-oneoff-time value="' + hm + '" aria-label="เวลา">') +
      H.field("คำสั่ง", '<select class="select" data-oneoff-action aria-label="คำสั่ง"><option>เปิด</option><option>ปิด</option><option>หรี่ 50%</option></select>') +
      H.field("กับ", '<select class="select" data-oneoff-target aria-label="เป้าหมาย"><option>โคมจริง ' + n + ' ดวง</option><option>โซนนี้ ' + M.zoneRows[0].lamps + ' ดวง</option></select>') + "</div>" +
      '<div class="row" style="justify-content:flex-end" data-perm="operate">' + H.btn("ตั้งเวลา", { icon: "clock", attrs: "data-oneoff" }) + "</div>" +
      '<div data-oneoff-status aria-live="polite"></div></div></div>';
  }

  /* ================= Energy Budgets ================= */
  PAGES["energy-budgets"] = {
    summary: "จากฟอร์มยาวหน้าเดียว แยกเป็น 'ดูสถานะงบ' (อ่าน) กับ 'แก้แผน' (เขียน) และให้กราฟเทียบเป้าอยู่บนสุด",
    shadcn: ["Card", "Select", "Input", "Button", "Table", "Progress", "Tabs", "Badge", "Alert", "Switch"],
    old: function () {
      return '<div class="card" style="margin-bottom:16px"><div class="card-content"><h1 class="h1">Energy budget planning</h1></div></div>' +
        H.card("", "", '<div class="filter-grid">' + H.field("Customer", H.select(["เทศบาลตัวอย่าง"])) + H.field("Year", H.select(["2026"])) + H.field("Month", H.select(["ธ.ค."])) + H.field("Lot", H.select(["ทุก Lot"])) + H.field("Zone", H.select(["ทุกโซน"])) + H.field("Tag", H.select(["ทุก Tag"])) + "</div>") +
        '<div style="margin-top:16px">' + H.card("Annual energy quota", "", '<div class="filter-grid">' + H.field("Annual quota (kWh)", H.input("", { value: "50000" })) + H.field("Tariff reference (THB/kWh)", H.input("", { value: "4.18" })) + H.btn("Distribute evenly", { v: "outline" }) + H.btn("Apply seasonal profile", { v: "outline" }) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Monthly targets", "", budgetTable(true)) + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("ธ.ค. Lot targets", "", H.table([{ key: "lot", label: "Lot" }, { key: "qty", label: "Eligible Lamps", num: true }, { key: "_t", label: "Lot target (kWh)", num: true, render: function () { return "1,400"; } }], M.lotRows)) + H.card("Scope budgets", "", H.table([{ key: "zone", label: "Zone" }, { key: "lamps", label: "Covered Lamps", num: true }, { key: "energy", label: "Actual", num: true }], M.zoneRows)) + "</div>" +
        '<div class="row" style="margin:16px 0">' + H.btn("Edit plan", { v: "outline" }) + H.btn("Cancel changes", { v: "outline" }) + H.btn("Save budget plan", {}) + "</div>" +
        '<div class="grid g-2">' + H.card("Allocation check", "", '<div class="skeleton" style="height:60px"></div>') + H.card("ธ.ค. guardrail", "", '<div class="filter-grid">' + H.field("Daily alert limit (kWh)", H.input("", { value: "180" })) + H.field("Alert policy", H.select(["แจ้งเมื่อเกิน 90%"])) + "</div>") + "</div>";
    },
    new: function () {
      var used = M.budget.slice(0, 11).reduce(function (a, b) { return a + b.actual; }, 0) + M.budget[11].actual, target = M.budget.reduce(function (a, b) { return a + b.target; }, 0);
      return header("งบพลังงาน", "ปี 2026 · เทศบาลตัวอย่าง", H.select(["2026", "2025", "2024"], { aria: "ปี" }) + H.btn("แก้แผนงบ", { icon: "edit", attrs: 'data-open-sheet="budget-sheet"' })) +
        '<div class="grid g-4">' + H.stat("ใช้ไปแล้วทั้งปี", used.toLocaleString() + " kWh", Math.round(used / target * 100) + "% ของเป้า " + target.toLocaleString()) + H.stat("เดือนนี้ (ธ.ค.)", M.budget[11].actual.toLocaleString() + " kWh", "62% ของเป้าเดือน · เหลือ 9 วัน") + H.stat("คาดการณ์สิ้นเดือน", "4,310 kWh", "ต่ำกว่าเป้า 4%") + H.stat("ค่าไฟโดยประมาณ" + H.chg("add", "แปลงเป็นบาท"), "฿ 18,016", "ที่ 4.18 บาท/kWh") + "</div>" +
        '<div style="margin-top:16px">' + H.card("เป้าเทียบใช้จริง รายเดือน" + H.chg("add", "กราฟอยู่บนสุด"), '<span class="row" style="gap:12px"><span class="row" style="gap:4px"><svg width="10" height="10"><rect width="10" height="10" rx="2" fill="var(--chart-1)"/></svg>เป้า</span><span class="row" style="gap:4px"><svg width="10" height="10"><rect width="10" height="10" rx="2" fill="var(--chart-3)"/></svg>ใช้จริง</span></span>', H.barChart(M.budget.map(function (b) { return { label: b.month, a: b.target, b: b.actual }; }), { pair: true, h: 220, aria: "เป้าเทียบใช้จริง" })) + "</div>" +
        '<div style="margin-top:16px">' + yearCompare() + "</div>" +
        '<div style="margin-top:16px">' + H.card("", "", H.tabs([{ label: "รายเดือน", body: budgetTable(false) }, { label: "ตาม Lot", body: H.table([{ key: "lot", label: "Lot" }, { key: "qty", label: "โคม", num: true }, { key: "_t", label: "เป้า (kWh)", num: true, render: function () { return "1,400"; } }, { key: "_p", label: "ใช้ไป", render: function (r, i) { return progressCell(55 + r.qty); } }], M.lotRows) }, { label: "ตามโซน", body: H.table([{ key: "zone", label: "โซน" }, { key: "lamps", label: "โคม", num: true }, { key: "energy", label: "ใช้จริง (kWh)", num: true }, { key: "_p", label: "ใช้ไป", render: function (r) { return progressCell(r.coverage - 20); } }], M.zoneRows) }], { aria: "มุมมองงบ" })) + "</div>" +
        '<aside class="sheet" id="budget-sheet" role="dialog" aria-modal="true" aria-labelledby="bs-title" hidden><div class="sheet-header"><h2 class="dialog-title" id="bs-title">แก้แผนงบปี 2026</h2><p class="dialog-desc">ระบบแบ่งเป้าเป็นรายเดือนให้อัตโนมัติ แก้รายเดือนได้ภายหลัง</p><button type="button" class="btn btn-ghost btn-icon btn-sm dialog-close" data-close aria-label="ปิด">' + H.icon("x") + '</button></div><div class="sheet-body stack">' +
          H.field("เป้าทั้งปี (kWh)", H.input("", { value: "50000" })) + H.field("ค่าไฟอ้างอิง (บาท/kWh)", H.input("", { value: "4.18" })) + H.field("วิธีแบ่งรายเดือน", H.toggleGroup(["เท่ากัน", "ตามฤดูกาล"])) + '<div class="separator"></div><h3 class="h3">การแจ้งเตือน' + H.chg("move", "guardrail ย้ายมาอยู่กับแผน") + "</h3>" + H.field("แจ้งเมื่อใช้ต่อวันเกิน (kWh)", H.input("", { value: "180" })) +
          '<div class="row" style="justify-content:space-between"><span>แจ้งเมื่อใช้ถึง 90% ของเป้าเดือน</span><label class="switch"><input type="checkbox" checked aria-label="แจ้งเตือน 90%"><span></span></label></div>' +
          '<div class="row" style="justify-content:flex-end;margin-top:8px">' + H.btn("ยกเลิก", { v: "outline", attrs: "data-close" }) + H.btn("บันทึกแผน", { attrs: 'data-close data-toast="บันทึกแผนงบแล้ว"' }) + "</div></div></aside>";
    },
    tasks: [["6", "พลังงานนิยามเดียวกับรายงาน", "ตัวเลขใช้จริงในการ์ดและกราฟ"], ["10", "ข้อมูลย้อนหลังข้ามปี", "ตัวเลือกปี 2024–2026"], ["9", "พลังงานรายเดือน / รายปี เทียบหลายปี", "การ์ด 'เทียบหลายปี': กราฟ 3 ปี + ตารางสรุปรายปี"]],
    reasons: [
      ["ตัวกรอง 6 ช่อง", "cut", "เหลือแค่ปี เดือน/Lot/โซนกลายเป็นแท็บด้านล่างแทน เพราะส่วนใหญ่ดูทั้งปีก่อน"],
      ["การ์ดสรุป 4 ใบ", "add", "ตอบคำถามผู้บริหาร 'ใช้ไปเท่าไร เกินงบไหม' ในจอแรก รวมค่าไฟเป็นบาท"],
      ["กราฟเป้าเทียบจริง", "add", "เดิมต้องอ่านตัวเลขในตาราง 12 แถว กราฟแท่งคู่เห็นเดือนที่เกินทันที"],
      ["Annual quota + ปุ่มแบ่ง", "move", "เป็นงานตั้งค่าปีละครั้ง ย้ายเข้า Sheet 'แก้แผนงบ' ไม่ให้เกะกะหน้าที่เปิดดูทุกวัน"],
      ["Edit / Cancel / Save", "merge", "เหลือปุ่มหลักเดียว 'แก้แผนงบ' ส่วนบันทึก/ยกเลิกอยู่ใน Sheet ชัดว่ากำลังแก้อยู่"],
      ["Lot targets + Scope budgets", "merge", "ตารางคล้ายกัน รวมเป็น Tabs รายเดือน / Lot / โซน พร้อม Progress bar แทนตัวเลขเปอร์เซ็นต์"],
      ["Guardrail / Alert policy", "move", "อยู่ใน Sheet เดียวกับแผน ใช้ Switch แทน Select"],
      ["เทียบหลายปี", "add", "เกณฑ์ข้อ 9 ขอพลังงานรายปี กราฟเส้นวางทุกปีบนแกนเดือนเดียวกัน เห็นทันทีว่าเดือนไหนใช้มากขึ้นหรือลดลง แยกปีด้วยความหนาและเส้นประแทนสี"],
      ["เทียบช่วงเดียวกัน + kWh ต่อดวง", "add", "ปีนี้ยังไม่จบ จึงเทียบ ม.ค.–พ.ย. ทุกปีให้ยุติธรรม และหารด้วยจำนวนโคม เพราะปีที่ติดโคมเพิ่มจะใช้ไฟรวมมากขึ้นแม้แต่ละดวงประหยัดลง"],
      ["Allocation check / Plan history / Recipients", "cut", "ไม่อยู่ในขอบเขต Slice 1 (Notifications ปิดไว้) ซ่อนก่อน"]
    ]
  };
  /* criterion 9: energy per month across years + per-year summary */
  function yearCompare() {
    var Y = M.yearly, last = Y[Y.length - 1], months = M.budget.map(function (b) { return b.month; });
    var style = [{ stroke: "var(--muted-foreground)", width: 1.5, dash: "5 4" }, { stroke: "var(--muted-foreground)", width: 2 }, { stroke: "var(--foreground)", width: 2.75 }];
    var series = Y.map(function (y, i) { return Object.assign({ name: "ปี " + y.year, values: y.months, partialLast: y.partial }, style[i]); });
    var sum = function (a) { return a.reduce(function (s, v) { return s + v; }, 0); };
    var rows = Y.map(function (y, i) {
      var ytd = sum(y.months.slice(0, 11)), prev = i ? sum(Y[i - 1].months.slice(0, 11)) : null, total = sum(y.months);
      return { year: y.year, total: total, partial: y.partial, ytd: ytd, chg: prev ? (ytd - prev) / prev * 100 : null, lamps: y.lamps, perLamp: ytd / 11 / y.lamps, cost: total * 4.18 };
    }).reverse();
    var lastChg = rows[0].chg, perChg = (rows[0].perLamp - rows[1].perLamp) / rows[1].perLamp * 100;
    return H.card("เทียบหลายปี" + H.chg("add", "เกณฑ์ข้อ 9"), "พลังงานรายเดือนของแต่ละปีบนแกนเดียวกัน · ปี " + last.year + " นับถึง 22 ธ.ค.",
      H.multiLine(series, months, { aria: "พลังงานรายเดือน เทียบปี " + Y.map(function (y) { return y.year; }).join(" ") }) +
      '<div class="alert" style="margin:16px 0">' + H.icon("info") + '<div class="alert-title">ม.ค.–พ.ย. ' + last.year + " ใช้ไฟ" + (lastChg < 0 ? "ลดลง " : "เพิ่มขึ้น ") + Math.abs(lastChg).toFixed(1) + "% จากปีก่อน · ต่อดวง" + (perChg < 0 ? "ลดลง " : "เพิ่มขึ้น ") + Math.abs(perChg).toFixed(1) + '%</div><div class="alert-desc">เทียบช่วง ม.ค.–พ.ย. ทุกปี เพราะ ธ.ค. ' + last.year + " ยังไม่ครบเดือน · จำนวนโคมเพิ่มจาก " + Y[0].lamps + " เป็น " + last.lamps + " ดวง จึงดู kWh ต่อดวงประกอบ</div></div>" +
      H.table([
        { key: "year", label: "ปี", sort: true, render: function (r) { return '<b>' + r.year + "</b>" + (r.partial ? ' <span class="badge badge-dashed">ยังไม่จบปี</span>' : ""); } },
        { key: "total", label: "ใช้ทั้งปี (kWh)", num: true, sort: true, render: function (r) { return "<span>" + r.total.toLocaleString() + (r.partial ? '<span class="muted small" style="display:block">ถึง 22 ธ.ค.</span>' : "") + "</span>"; } },
        { key: "ytd", label: "ม.ค.–พ.ย. (kWh)", num: true, sort: true, render: function (r) { return r.ytd.toLocaleString(); } },
        { key: "chg", label: "เทียบปีก่อน", num: true, render: function (r) { return r.chg == null ? '<span class="muted">—</span>' : '<span class="badge ' + (r.chg < 0 ? "badge-outline" : "") + '">' + H.icon(r.chg < 0 ? "trendDown" : "trendUp", "icon-sm") + (r.chg > 0 ? "+" : "") + r.chg.toFixed(1) + "%</span>"; } },
        { key: "lamps", label: "โคม", num: true },
        { key: "perLamp", label: "kWh/ดวง/เดือน", num: true, sort: true, render: function (r) { return r.perLamp.toFixed(1); } },
        { key: "cost", label: "ค่าไฟ (บาท)", num: true, render: function (r) { return Math.round(r.cost).toLocaleString(); } }
      ], rows), { actions: '<div class="dropdown"><button type="button" class="btn btn-outline btn-sm" data-dropdown aria-haspopup="menu" aria-expanded="false">' + H.icon("download") + '<span>ส่งออก</span></button><div class="menu" role="menu" hidden><button class="menu-item" role="menuitem">' + H.icon("download") + 'CSV</button><button class="menu-item" role="menuitem">' + H.icon("download") + "Excel (.xlsx)</button></div></div>" });
  }
  function progressCell(p) { p = Math.max(5, Math.min(100, p)); return '<div class="row" style="gap:8px;flex-wrap:nowrap"><div class="progress" style="width:100px"><i style="width:' + p + '%"></i></div><span class="small tabular">' + p + "%</span></div>"; }
  function budgetTable(old) {
    return H.table([{ key: "month", label: old ? "Month" : "เดือน" }, { key: "target", label: old ? "Target (kWh)" : "เป้า (kWh)", num: true, render: function (r) { return r.target.toLocaleString(); } }, { key: "actual", label: old ? "Actual / forecast" : "ใช้จริง", num: true, render: function (r) { return r.actual.toLocaleString(); } },
      { key: "_s", label: old ? "Status" : "สถานะ", render: function (r) { var p = r.actual / r.target; return p > 1 ? '<span class="badge">' + H.icon("alert", "icon-sm") + "เกินเป้า</span>" : p > 0.95 ? '<span class="badge badge-dashed">ใกล้เป้า</span>' : '<span class="badge badge-outline">ในเป้า</span>'; } }], M.budget);
  }

  /* ================= Reports ================= */
  PAGES.reports = {
    summary: "เปลี่ยนจากหน้าแสดงตาราง 3 ชุดต่อกัน เป็น 'เลือกรายงาน → ดูตัวอย่าง → ส่งออก' ตามที่ผู้ใช้ทำจริง",
    shadcn: ["Card", "Select", "Input", "Button", "Table", "Badge", "Toggle Group", "Tabs", "Alert"],
    old: function () {
      return oldHeader("Backoffice Reports", []) +
        '<div class="grid g-3">' + H.card("Reports & Package Analysis", "", '<p class="muted small">ภาพรวมรายงาน</p>') + H.card("Access Status", "", '<span class="badge badge-outline">Allowed</span>') + H.card("Next Actions", "", '<p class="muted small">—</p>') + "</div>" +
        '<div style="margin-top:16px">' + H.card("Report Filters", "", '<div class="filter-grid">' + ["Scope", "Report", "Period", "Output", "Account scope", "Customer", "Zone", "Tag", "Device Set", "Search", "Expiry From", "Expiry To"].map(function (l) { return H.field(l, /Expiry/.test(l) ? H.input("", { type: "date" }) : l === "Search" ? H.input("") : H.select(["ทั้งหมด"])); }).join("") + H.btn("Apply", {}) + "</div>") + "</div>" +
        '<div class="grid g-2" style="margin-top:16px">' + H.card("Report Readiness", "", '<div class="skeleton" style="height:50px"></div>') + H.card("Export Reports", "", '<div class="row">' + H.btn("CSV", { v: "outline" }) + H.btn("PDF", { v: "outline" }) + H.btn("Excel", { v: "outline" }) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Package / Customer Summary", "", H.table([{ key: "customer", label: "Customer" }, { key: "lot", label: "Lot" }, { key: "pkg", label: "Package revision" }, { key: "expires", label: "Service ends" }, { key: "days", label: "Days to service end", num: true }, { key: "mapped", label: "Devices", num: true }], M.lotRows)) + "</div>" +
        '<div style="margin-top:16px">' + H.card("Device Operational Summary", "", H.table([lampCol, { key: "customer", label: "Customer" }, { key: "zone", label: "Zone" }, { key: "tag", label: "Tag" }, stateCol, { key: "dim", label: "Brightness", num: true }, { key: "voltage", label: "Voltage", num: true }, { key: "current", label: "Current", num: true }, { key: "power", label: "Power", num: true }, { key: "energy", label: "Energy", num: true }, { key: "pf", label: "PF", num: true }, { key: "lastSeen", label: "Last seen" }], deviceRows(), { pager: true, pageSize: 6 })) + "</div>" +
        '<div style="margin-top:16px">' + H.card("Active Fault Summary", "", faultList()) + "</div>";
    },
    new: function () {
      var types = [["zap", "พลังงานรายวัน/เดือน", "kWh และค่าไฟตามโซน Lot หรือดวง"], ["lamp", "สถานะการทำงานของโคม", "ออนไลน์ ชั่วโมงเปิด ค่าไฟฟ้าล่าสุด"], ["alert", "โคมขัดข้อง", "รายการที่ยังไม่แก้ และเวลาที่เกิด"], ["remote", "ประวัติการสั่งงาน", "คำสั่งรายดวง กลุ่ม และตามตารางเวลา"], ["lots", "Lot และอายุบริการ", "จำนวนโคมต่อ Lot และวันหมดอายุ"]];
      return header("รายงาน", "เลือกรายงาน ตั้งช่วงเวลา แล้วส่งออก", "") +
        '<div class="grid g-side">' +
          H.card("ประเภทรายงาน" + H.chg("merge", "รวม Scope/Report/Output"), "", '<div class="list rail-list">' + types.map(function (t, i) {
            return '<label class="list-row" style="padding:10px;border-radius:6px;cursor:pointer;' + (i === 0 ? "background:var(--accent)" : "") + '"><input type="radio" name="rtype" ' + (i === 0 ? "checked" : "") + ' style="accent-color:var(--primary)"><div style="flex:1">' + '<div style="font-weight:500" class="row">' + H.icon(t[0], "icon-sm") + t[1] + '</div><div class="muted small">' + t[2] + "</div></div></label>";
          }).join("") + "</div>") +
          '<div class="stack">' + H.card("ตั้งค่ารายงาน", "", '<div class="filter-grid">' + H.field("ช่วงเวลา", H.toggleGroup(["7 วัน", "เดือนนี้", "13 เดือน", "กำหนดเอง"], 1)) + H.field("โซน", H.select(["ทุกโซน"].concat(M.zones))) + H.field("Lot", H.select(["ทุก Lot"].concat(M.lots))) + H.field("แยกตาม", H.select(["วัน", "สัปดาห์", "เดือน"])) + "</div>",
            { actions: '<div class="dropdown"><button type="button" class="btn" data-dropdown aria-haspopup="menu" aria-expanded="false">' + H.icon("download") + '<span>ส่งออก</span>' + H.icon("chevronD", "icon-sm") + '</button><div class="menu" role="menu" hidden><button class="menu-item" role="menuitem">PDF</button><button class="menu-item" role="menuitem">Excel (.xlsx)</button><button class="menu-item" role="menuitem">CSV</button></div></div>' }) +
          H.card("ตัวอย่างรายงาน" + H.chg("add", "ดูก่อนส่งออก"), "พลังงานรายวัน · ธ.ค. 2026 · ทุกโซน", H.lineChart(M.budget.map(function (b) { return b.actual / 30; }), { labels: M.budget.map(function (b) { return b.month; }), h: 160, aria: "ตัวอย่างพลังงาน" }) + '<div class="alert" style="margin-top:12px">' + H.icon("info") + '<div class="alert-title">ข้อมูลไม่ครบ 1 โซน' + H.chg("add", "Task 6") + '</div><div class="alert-desc">โซนที่มีป้าย "ไม่ครบ" คิดเฉพาะค่าที่ได้รับจริง ไม่เดาค่าที่หายไป ไฟล์ CSV/XLSX มีคอลัมน์สถานะข้อมูลเดียวกัน</div></div>' +
          '<div style="margin-top:12px">' + H.table([{ key: "zone", label: "โซน", sort: true }, { key: "lamps", label: "โคม", num: true }, { key: "energy", label: "พลังงาน (kWh)", sort: true, num: true }, { key: "coverage", label: "ข้อมูล", sort: true, render: function (r) { return r.coverage < 95 ? '<span class="badge badge-dashed">' + H.icon("alert", "icon-sm") + "ไม่ครบ · " + r.coverage + "%</span>" : '<span class="badge badge-outline">' + H.icon("check", "icon-sm") + "ครบ</span>"; } }], M.zoneRows) + "</div>") + "</div>" +
        "</div>";
    },
    tasks: [["6", "พลังงานนิยามเดียว · ป้ายข้อมูลไม่ครบ · ส่งออก CSV/XLSX", "ตัวอย่างรายงาน + ปุ่มส่งออก"], ["10", "เลือกช่วง 13 เดือน", "ช่วงเวลา → 13 เดือน"]],
    reasons: [
      ["การ์ด Access Status / Next Actions / Readiness", "cut", "เป็นข้อมูลภายในระบบ ผู้ใช้ไม่ต้องรู้ ถ้าไม่มีสิทธิ์จะไม่เห็นเมนูอยู่แล้ว"],
      ["ตัวกรอง 12 ช่อง", "merge", "เลือก 'ประเภทรายงาน' ทางซ้ายก่อน แล้วแสดงเฉพาะตัวกรองที่รายงานนั้นใช้ (ช่วงเวลา โซน Lot) Expiry/Search ไม่จำเป็นสำหรับรายงานส่วนใหญ่"],
      ["Export Reports (การ์ดแยก)", "move", "ย้ายเป็นปุ่มหลัก 'ส่งออก' แบบ Dropdown ชิดกับตัวเลือก กดครั้งเดียวได้ไฟล์"],
      ["ตาราง 3 ชุดยาวต่อกัน", "merge", "แสดงเฉพาะรายงานที่เลือกในส่วน 'ตัวอย่าง' หน้าเลยสั้นลงมาก และผู้ใช้เห็นสิ่งที่จะได้ก่อนส่งออก"],
      ["Device Operational Summary 13 คอลัมน์", "cut", "กว้างเกินจอ ย้ายไปเป็นรายงาน 'สถานะการทำงานของโคม' ในไฟล์ส่งออก ซึ่งยังมีครบทุกคอลัมน์"],
      ["ประเภทรายงานแบบ Radio", "add", "ตั้งชื่อตามสิ่งที่ผู้ใช้ต้องการ (พลังงาน, ขัดข้อง, การสั่งงาน) แทนชื่อระบบ เช่น Package / Customer Summary"]
    ]
  };

  /* ================= Audit Logs ================= */
  PAGES["audit-logs"] = {
    summary: "บันทึกการใช้งานเป็นตารางค้นหา ตัวกรองยุบเป็นแถบเดียว และย้ายปุ่มลบบันทึกออกไปไว้ในเมนูที่ต้องตั้งใจกด",
    shadcn: ["Data Table", "Input", "Select", "Toggle Group", "Badge", "Sheet", "Dropdown Menu", "Alert Dialog", "Pagination"],
    old: function () {
      return oldHeader("Audit Logs", []) + '<p class="muted" style="margin:-8px 0 16px">Management Activity Monitor</p>' +
        H.card("Filters", "", '<div class="filter-grid">' + ["Dealer / customer", "Account", "Event", "Action", "Source", "Target", "Sign-in event", "User", "Status", "Time range"].map(function (l) { return H.field(l, H.select(["ทั้งหมด"])); }).join("") + H.field("From", H.input("", { type: "date" })) + H.field("To", H.input("", { type: "date" })) + H.field("Search", H.input("")) + H.btn("Apply filters", {}) + "</div>") +
        '<div style="margin-top:16px">' + H.card("Delete Audit Logs", "", '<div class="filter-grid">' + H.field("Start month", H.input("", { type: "month" })) + H.field("End month", H.input("", { type: "month" })) + H.btn("Delete", { v: "destructive", icon: "trash" }) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("", "", auditTable(true)) + "</div>";
    },
    new: function () {
      return header("บันทึกการใช้งาน", "ใครทำอะไร เมื่อไร · ส่งออกได้เฉพาะขอบเขตที่บัญชีนี้เห็น",
          '<div class="dropdown"><button type="button" class="btn btn-outline btn-sm" data-dropdown aria-haspopup="menu" aria-expanded="false">' + H.icon("more") + '<span>เพิ่มเติม</span></button><div class="menu" role="menu" hidden>' +
          '<button class="menu-item" role="menuitem" data-toast="ส่งออก CSV ตามตัวกรองและขอบเขตสิทธิ์ (จำลอง)">' + H.icon("download") + "ส่งออก CSV</button>" +
          '<div class="menu-sep" data-perm="admin"></div><button class="menu-item" role="menuitem" data-open-sheet="audit-delete" data-perm="admin">' + H.icon("trash") + "ลบบันทึกตามช่วงเดือน…</button></div></div>") +
        '<div class="filterbar" style="margin-bottom:12px">' + H.search("ค้นหาผู้ใช้ กิจกรรม หรือเป้าหมาย") + H.select(["ทุกเหตุการณ์", "เข้าสู่ระบบ", "ออกจากระบบ", "สั่งงาน", "แก้ไข", "ส่งออก"], { aria: "เหตุการณ์" }) +
          H.select(["ทุกแหล่ง", "การยืนยันตัวตน", "การจัดการ"], { aria: "แหล่ง" }) + H.select(["7 วันล่าสุด", "30 วัน", "13 เดือน", "กำหนดเอง"], { aria: "ช่วงเวลา" }) + H.toggleGroup(["ทั้งหมด", "สำเร็จ", "ล้มเหลว"]) + H.chg("merge", "13 ตัวกรอง → 5") + "</div>" +
        auditTable(false) +
        '<div class="dialog" id="audit-delete" role="alertdialog" aria-modal="true" aria-labelledby="ad-title" aria-describedby="ad-desc" hidden><h2 class="dialog-title" id="ad-title">ลบบันทึกตามช่วงเดือน</h2><p class="dialog-desc" id="ad-desc">ลบแล้วกู้คืนไม่ได้ ระบบบันทึกว่าใครเป็นผู้ลบ</p>' +
          '<div class="grid g-2" style="margin-top:16px;gap:12px">' + H.field("ตั้งแต่เดือน", H.input("", { type: "month", value: "2025-11" })) + H.field("ถึงเดือน", H.input("", { type: "month", value: "2025-12" })) + "</div>" +
          '<div class="alert" style="margin-top:12px">' + H.icon("audit") + '<div class="alert-title">บันทึกเข้า/ออกจากระบบลบไม่ได้' + H.chg("add", "Task 9") + '</div><div class="alert-desc">บันทึกจากแหล่ง "การยืนยันตัวตน" ถูกกันไว้ ระบบจะข้ามให้อัตโนมัติ ลบได้เฉพาะบันทึกการจัดการ</div></div>' +
          '<div class="dialog-footer"><button class="btn btn-outline" data-close>ยกเลิก</button><button class="btn btn-destructive" data-close data-toast="ลบบันทึกการจัดการในช่วงที่เลือกแล้ว (จำลอง) · ข้ามบันทึกการยืนยันตัวตน">' + H.icon("trash") + "ลบบันทึก</button></div></div>";
    },
    tasks: [["9", "ตัวกรอง + ส่งออก CSV ตามขอบเขต + ห้ามลบบันทึกเข้า/ออกระบบ", "แถบตัวกรอง (แหล่ง) · เมนูเพิ่มเติม → ลบ"]],
    reasons: [
      ["ฟอร์มตัวกรอง 13 ช่อง", "merge", "เหลือค้นหา + เหตุการณ์ + ช่วงเวลา + ผลลัพธ์ ช่อง Action/Source/Target/Sign-in ค้นผ่านช่องค้นหาได้"],
      ["การ์ด Delete Audit Logs", "move", "เป็นการกระทำที่ย้อนกลับไม่ได้ ไม่ควรวางเด่นกลางหน้า ย้ายเข้าเมนู 'เพิ่มเติม' และต้องยืนยันด้วย Alert Dialog"],
      ["คอลัมน์ Account", "cut", "ลูกค้ามีบัญชีเดียว คอลัมน์นี้ซ้ำทุกแถว (Dealer ยังเห็นในมุมของตัวเอง)"],
      ["คอลัมน์ + ตัวกรอง แหล่ง", "keep", "Task 9: ต้องแยกบันทึกการยืนยันตัวตน (เข้า/ออกระบบ) ออกจากบันทึกการจัดการ เพราะกฎการลบต่างกัน"],
      ["Dialog ลบ", "add", "Task 9: บอกชัดก่อนลบว่าบันทึกเข้า/ออกระบบลบไม่ได้ และเมนูลบเห็นเฉพาะ Admin"],
      ["Details", "move", "เปลี่ยนเป็นเมนูท้ายแถวแทนข้อความยาวในตาราง"],
      ["Badge ผลลัพธ์", "keep", "สำเร็จ = ขอบ + เครื่องหมายถูก, ล้มเหลว = ทึบ + กากบาท อ่านได้โดยไม่ใช้สี"]
    ]
  };
  function auditTable(old) {
    var cols = [{ key: "time", label: old ? "Time" : "เวลา", sort: true }, { key: "actor", label: old ? "Actor" : "ผู้ใช้", sort: true, render: function (r) { return '<span class="mono">' + r.actor + "</span>"; } }];
    if (old) cols.push({ key: "account", label: "Account" });
    cols.push({ key: "event", label: old ? "Event" : "เหตุการณ์", render: function (r) { return '<span class="badge badge-secondary">' + r.event + "</span>"; } }, { key: "activity", label: old ? "Activity" : "กิจกรรม" }, { key: "target", label: old ? "Target" : "เป้าหมาย" });
    cols.push({ key: "source", label: old ? "Source" : "แหล่ง", render: function (r) { return old ? r.source : '<span class="badge ' + (r.source === "การยืนยันตัวตน" ? "badge-outline" : "badge-secondary") + '">' + (r.source === "การยืนยันตัวตน" ? H.icon("audit", "icon-sm") : "") + r.source + "</span>"; } });
    cols.push({ key: "status", label: old ? "Status" : "ผล", render: function (r) { return H.resultBadge(r.status); } });
    cols.push(old ? { key: "_d", label: "Details", render: function () { return H.btn("View", { v: "link" }); } } : menuCol);
    var rows = []; for (var i = 0; i < 4; i++) rows = rows.concat(M.audit);
    return H.table(cols, rows, { pager: true, pageSize: 8 });
  }

  /* ================= User Management ================= */
  PAGES["user-management"] = {
    summary: "ตารางผู้ใช้ที่อ่านง่ายขึ้น ปุ่มส่งคำเชิญเป็นปุ่มหลัก และย้ายการกระทำรายคนเข้าเมนูท้ายแถว",
    shadcn: ["Data Table", "Avatar", "Badge", "Dropdown Menu", "Dialog", "Input", "Select", "Button", "Tabs"],
    old: function () {
      return oldHeader("User Management", []) +
        H.card("Membership actions", "", '<div class="row">' + H.btn("Invite member", {}) + H.btn("Permissions", { v: "outline" }) + "</div>") +
        '<div style="margin-top:16px">' + H.card("", "", H.table([{ key: "email", label: "User" }, { key: "role", label: "Role" }, { key: "status", label: "Status" }, { key: "last", label: "Last Login" }, { key: "_s", label: "Session", render: function () { return "—"; } }, { key: "_i", label: "Invitation", render: function (r) { return /รอ/.test(r.status) ? "Pending" : "Accepted"; } }, { key: "_a", label: "Actions", render: function () { return '<div class="row">' + H.btn("Resend", { v: "outline", size: "xs" }) + H.btn("Deactivate", { v: "outline", size: "xs" }) + "</div>"; } }], M.users)) + "</div>";
    },
    new: function () {
      return header("ผู้ใช้งาน", M.users.length + " คน · 1 รอตอบรับคำเชิญ", H.btn("สิทธิ์ตามบทบาท", { v: "outline" }) + H.btn("เชิญผู้ใช้", { icon: "mail", attrs: 'data-open-sheet="invite-dialog"' })) +
        '<div class="filterbar" style="margin-bottom:12px">' + H.search("ค้นหาชื่อหรืออีเมล") + H.select(["ทุกบทบาท", "Customer Admin", "Operator", "Viewer"], { aria: "บทบาท" }) + H.toggleGroup(["ทั้งหมด", "ใช้งาน", "รอตอบรับ", "ปิดใช้งาน"]) + "</div>" +
        H.table([{ key: "name", label: "ผู้ใช้", sort: true, render: function (r) { return '<div class="row" style="flex-wrap:nowrap"><span class="avatar">' + r.name.slice(0, 2) + '</span><div><div style="font-weight:500">' + r.name + '</div><div class="muted small">' + r.email + "</div></div></div>"; } }, { key: "role", label: "บทบาท", sort: true, render: function (r) { return '<span class="badge badge-secondary">' + r.role + "</span>"; } }, { key: "status", label: "สถานะ" + H.chg("merge", "รวม Status + Invitation"), render: function (r) { return H.resultBadge(r.status); } }, { key: "last", label: "เข้าใช้ล่าสุด" },
          { key: "_m", label: '<span class="sr-only">การทำงาน</span>', render: function (r) { return '<div class="dropdown"><button type="button" class="btn btn-ghost btn-icon btn-sm" data-dropdown aria-label="การทำงานของ ' + r.name + '" aria-haspopup="menu" aria-expanded="false">' + H.icon("more") + '</button><div class="menu" role="menu" hidden><button class="menu-item" role="menuitem">' + H.icon("edit") + "เปลี่ยนบทบาท</button>" + (/รอ/.test(r.status) ? '<button class="menu-item" role="menuitem">' + H.icon("mail") + "ส่งคำเชิญอีกครั้ง</button>" : "") + '<div class="menu-sep"></div><button class="menu-item" role="menuitem">' + H.icon("x") + "ปิดการใช้งาน</button></div></div>"; } }], M.users) +
        '<div class="dialog" id="invite-dialog" role="dialog" aria-modal="true" aria-labelledby="inv-title" hidden><h2 class="dialog-title" id="inv-title">เชิญผู้ใช้</h2><p class="dialog-desc">ระบบจะส่งอีเมลเชิญ ผู้ใช้ตั้งรหัสผ่านเองจากลิงก์</p><div class="stack" style="margin-top:16px">' + H.field("อีเมล", H.input("name@example.test", { type: "email" })) + H.field("บทบาท", H.select(["Operator", "Viewer", "Customer Admin"])) + '</div><div class="dialog-footer"><button class="btn btn-outline" data-close>ยกเลิก</button><button class="btn" data-close data-toast="ส่งคำเชิญแล้ว (จำลอง)">ส่งคำเชิญ</button></div></div>';
    },
    tasks: [["11", "บัญชีและบทบาทเดโม", "คอลัมน์บทบาท · ลองสลับบทบาทบนแถบบน"]],
    reasons: [
      ["การ์ด Membership actions", "move", "ปุ่มเชิญย้ายขึ้นหัวหน้าเป็นปุ่มหลัก ไม่ต้องมีการ์ดแยกแค่เพื่อวางปุ่ม"],
      ["คอลัมน์ User (อีเมลอย่างเดียว)", "keep", "เพิ่ม Avatar และชื่อ จำคนได้เร็วกว่าอ่านอีเมล"],
      ["Status + Invitation", "merge", "สองคอลัมน์บอกเรื่องเดียวกัน รวมเป็น Badge สถานะเดียว: ใช้งาน / รอตอบรับ / ปิดใช้งาน"],
      ["Session", "cut", "ว่างเกือบทุกแถว ไม่ช่วยตัดสินใจ"],
      ["ปุ่ม Resend / Deactivate ทุกแถว", "move", "ย้ายเข้าเมนูท้ายแถว แสดง 'ส่งอีกครั้ง' เฉพาะคนที่ยังไม่ตอบรับ ลดโอกาสกดปิดใช้งานผิดคน"],
      ["ตัวกรองบทบาท/สถานะ", "add", "หาเฉพาะคนที่รอตอบรับหรือเฉพาะ Operator ได้เร็ว"]
    ]
  };

  /* ================= Settings ================= */
  PAGES.settings = {
    summary: "แยกหน้าตั้งค่าที่ยาวต่อกันเป็นหมวดทางซ้าย ฟอร์มแต่ละหมวดมีปุ่มบันทึกของตัวเอง",
    shadcn: ["Card", "Tabs (vertical)", "Input", "Select", "Switch", "Button", "Separator", "Alert"],
    old: function () {
      return oldHeader("Settings", []) +
        H.card("Scope", "", '<div class="filter-grid">' + H.field("Account", H.select(["เทศบาลตัวอย่าง"])) + H.btn("Apply", {}) + "</div>") +
        '<div style="margin-top:16px">' + H.card("Appearance", "", '<div class="filter-grid">' + H.field("Primary color", H.input("", { value: "#1f6feb" })) + H.field("Secondary color", H.input("", { value: "#0ea5e9" })) + H.field("Account logo", H.input("", { type: "file" })) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Profile", "", '<div class="filter-grid">' + H.field("ชื่อ", H.input("", { value: "ผู้ดูแลตัวอย่าง" })) + H.field("อีเมล", H.input("", { value: "admin@example.test" })) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Notifications", "", '<div class="skeleton" style="height:60px"></div>') + "</div>" +
        '<div style="margin-top:16px">' + H.card("Financial", "", '<div class="filter-grid">' + H.field("Baseline source", H.select(["หลอดเดิม 250W"])) + H.field("Target operating hours", H.input("", { value: "12" })) + H.field("Projected savings", H.input("", { value: "45%" })) + H.field("Expected ROI", H.input("", { value: "3.2 ปี" })) + "</div>") + "</div>" +
        '<div style="margin-top:16px">' + H.card("Security", "", '<div class="skeleton" style="height:60px"></div>') + "</div>" +
        '<div class="row" style="margin-top:16px">' + H.btn("Save", {}) + "</div>";
    },
    new: function () {
      var sections = [["โปรไฟล์", "users"], ["หน่วยงาน", "lots"], ["หน้าตา", "eye"], ["การเงินและความคุ้มค่า", "budget"], ["ความปลอดภัย", "audit"]];
      return header("ตั้งค่า", "", "") +
        '<div class="grid g-side g-side-sm">' +
          '<nav aria-label="หมวดตั้งค่า" class="stack settings-nav" style="gap:2px">' + sections.map(function (s, i) { return '<a href="#" class="sidebar-item" data-settings-nav="' + s[0] + '"' + (i === 0 ? ' aria-current="page"' : "") + ">" + H.icon(s[1]) + s[0] + "</a>"; }).join("") + "</nav>" +
          '<div class="stack">' +
            H.card("โปรไฟล์", "ข้อมูลที่แสดงในบันทึกการใช้งาน", '<div class="grid g-2" style="gap:12px">' + H.field("ชื่อ", H.input("", { value: "ผู้ดูแลตัวอย่าง" })) + H.field("อีเมล", H.input("", { value: "admin@example.test" })) + H.field("ภาษา", H.select(["ไทย", "English"])) + H.field("เขตเวลา", H.select(["Asia/Bangkok"])) + "</div>", { actions: H.btn("บันทึก", { size: "sm", attrs: 'data-toast="บันทึกโปรไฟล์แล้ว"' }) }) +
            H.card("หน้าตา", "โลโก้และสีของหน่วยงาน" + H.chg("keep"), '<div class="grid g-2" style="gap:12px">' + H.field("โลโก้", '<div class="row"><span class="avatar" style="border-radius:8px">LOGO</span>' + H.btn("อัปโหลด", { v: "outline", size: "sm" }) + "</div>") + H.field("สีหลัก", '<div class="row"><input type="color" class="color-swatch" value="#171717" aria-label="สีหลัก">' + H.input("", { value: "#171717", cls: "input-sm" }) + "</div>") + "</div>", { actions: H.btn("บันทึก", { size: "sm", attrs: 'data-toast="บันทึกแล้ว"' }) }) +
            H.card("การเงินและความคุ้มค่า", "ใช้คำนวณเงินที่ประหยัดได้ในรายงาน", '<div class="grid g-2" style="gap:12px">' + H.field("หลอดเดิมที่เทียบ", H.select(["หลอดโซเดียม 250W", "หลอด LED 100W"])) + H.field("ชั่วโมงเปิดต่อวัน", H.input("", { value: "12" })) + "</div>" + '<div class="alert" style="margin-top:12px">' + H.icon("info") + '<div class="alert-title">คาดว่าประหยัด 45% · คืนทุนใน 3.2 ปี' + H.chg("move", "ค่าคำนวณแสดงเป็นผล ไม่ใช่ช่องกรอก") + '</div><div class="alert-desc">คำนวณจากค่าด้านบนและการใช้จริง 30 วันล่าสุด</div></div>', { actions: H.btn("บันทึก", { size: "sm", attrs: 'data-toast="บันทึกแล้ว"' }) }) +
            H.card("ความปลอดภัย", "", '<div class="list"><div class="list-row"><div style="flex:1"><div style="font-weight:500">ยืนยันตัวตน 2 ขั้น</div><div class="muted small">ใช้แอปยืนยันตัวตนเมื่อเข้าสู่ระบบ</div></div><label class="switch"><input type="checkbox" aria-label="ยืนยันตัวตน 2 ขั้น"><span></span></label></div><div class="list-row"><div style="flex:1"><div style="font-weight:500">ออกจากระบบอัตโนมัติ</div><div class="muted small">เมื่อไม่ได้ใช้งาน 30 นาที</div></div><label class="switch"><input type="checkbox" checked aria-label="ออกจากระบบอัตโนมัติ"><span></span></label></div></div>') +
          "</div></div>";
    },
    reasons: [
      ["Scope + Apply", "cut", "ลูกค้ามีบัญชีเดียว ไม่ต้องเลือกขอบเขตก่อนตั้งค่า"],
      ["หน้ายาวต่อกัน 6 ส่วน + Save ปุ่มเดียวล่างสุด", "move", "แยกหมวดทางซ้าย และให้แต่ละการ์ดมีปุ่มบันทึกของตัวเอง เดิมแก้ส่วนบนแล้วต้องเลื่อนลงไปกด Save ไกลมาก"],
      ["Notifications", "cut", "การแจ้งเตือนไม่อยู่ใน Slice 1 ซ่อนไว้ก่อน"],
      ["Projected savings / ROI (ช่องกรอก)", "move", "เป็นค่าที่ระบบคำนวณ ไม่ควรให้กรอกเอง เปลี่ยนเป็น Alert แสดงผล"],
      ["Primary / Secondary color", "merge", "เหลือสีหลักสีเดียว พร้อมตัวเลือกสี ลดโอกาสได้สีที่อ่านไม่ออก"],
      ["ความปลอดภัย", "keep", "ใช้ Switch ของ shadcn สำหรับเปิด/ปิด อ่านสถานะได้ทันที"]
    ]
  };

  /* ================= Lots ================= */
  PAGES.lots = {
    summary: "Lot คือสัญญา/ชุดโคมที่ซื้อ เน้นสิ่งที่ต้องรู้: ติดตั้งครบหรือยัง และบริการหมดเมื่อไร",
    shadcn: ["Card", "Data Table", "Progress", "Badge", "Input", "Dropdown Menu", "Alert", "Button"],
    old: function () {
      return oldHeader("Lots", []) +
        H.card("", "", '<div class="filterbar">' + H.search("ค้นหา Lot") + H.btn("Clear", { v: "outline" }) + "</div>") +
        '<div style="margin-top:16px">' + H.card("", "", H.table([{ key: "lot", label: "Lot", render: function (r) { return '<span class="mono">' + r.lot + "</span>"; } }, { key: "customer", label: "Customer / Dealer" }, { key: "pkg", label: "Package revision" }, { key: "_s", label: "Lot status", render: function () { return '<span class="badge badge-outline">Active</span>'; } }, { key: "mapped", label: "Assets & mapping", render: function (r) { return r.mapped + " / " + r.qty; } }, { key: "expires", label: "Service / data access" }, { key: "_o", label: "", render: function () { return H.btn("Open", { v: "outline", size: "xs" }); } }], M.lotRows)) + "</div>";
    },
    new: function () {
      return header("Lot", M.lotRows.length + " Lot · " + M.lotRows.reduce(function (a, r) { return a + r.qty; }, 0) + " ดวงตามสัญญา", H.btn("ส่งออก", { v: "outline", icon: "download" })) +
        '<div class="alert" style="margin-bottom:16px">' + H.icon("alert") + '<div class="alert-title">LOT-2026-C บริการจะหมดใน 9 วัน' + H.chg("add", "เตือนล่วงหน้า") + '</div><div class="alert-desc">หลังหมดอายุจะดูข้อมูลย้อนหลังได้ แต่สั่งงานโคมใน Lot นี้ไม่ได้ ติดต่อผู้ขายเพื่อต่ออายุ</div></div>' +
        '<div class="filterbar" style="margin-bottom:12px">' + H.search("ค้นหา Lot") + H.toggleGroup(["ทั้งหมด", "ใกล้หมดอายุ", "ติดตั้งไม่ครบ"]) + "</div>" +
        H.table([{ key: "lot", label: "Lot", sort: true, render: function (r) { return '<div class="mono" style="font-weight:600">' + r.lot + '</div><div class="muted small">' + r.pkg + "</div>"; } },
          { key: "mapped", label: "ติดตั้งแล้ว" + H.chg("add", "Progress แทนตัวเลข"), sort: true, render: function (r) { var p = Math.min(100, Math.round(r.mapped / r.qty * 100)); return '<div class="row" style="gap:8px;flex-wrap:nowrap"><div class="progress" style="width:120px"><i style="width:' + p + '%"></i></div><span class="small tabular">' + r.mapped + " / " + r.qty + "</span></div>"; } },
          { key: "expires", label: "บริการถึง", sort: true }, { key: "days", label: "เหลือ", sort: true, num: true, render: function (r) { return r.days < 30 ? '<span class="badge">' + H.icon("clock", "icon-sm") + r.days + " วัน</span>" : '<span class="tabular">' + r.days + " วัน</span>"; } },
          { key: "_m", label: '<span class="sr-only">การทำงาน</span>', render: function () { return '<div class="dropdown"><button type="button" class="btn btn-ghost btn-icon btn-sm" data-dropdown aria-label="การทำงาน" aria-haspopup="menu" aria-expanded="false">' + H.icon("more") + '</button><div class="menu" role="menu" hidden><button class="menu-item" role="menuitem">' + H.icon("eye") + 'ดูโคมใน Lot</button><button class="menu-item" role="menuitem">' + H.icon("map") + "ดูบนแผนที่</button></div></div>"; } }], M.lotRows);
    },
    reasons: [
      ["Customer / Dealer", "cut", "ลูกค้าเห็นแต่ของตัวเอง คอลัมน์นี้ซ้ำทุกแถว (Dealer ยังเห็นได้ในมุมมองของ Dealer)"],
      ["Package revision", "merge", "ย้ายเป็นบรรทัดรองใต้ชื่อ Lot ไม่ต้องมีคอลัมน์เอง"],
      ["Assets & mapping (x / y)", "keep", "เพิ่ม Progress bar เห็นว่าติดตั้งครบหรือยังโดยไม่ต้องคำนวณ"],
      ["วันหมดอายุ + เหลือกี่วัน", "add", "แยกคอลัมน์ 'เหลือ' ที่เรียงได้ และเน้น Lot ที่เหลือน้อยกว่า 30 วัน"],
      ["Alert ใกล้หมดอายุ", "add", "บอกผลกระทบชัดเจน (สั่งงานไม่ได้) ก่อนที่ผู้ใช้จะเจอปัญหาเอง"],
      ["Lot status (Active ทุกแถว)", "cut", "ไม่ให้ข้อมูลเพิ่ม เพราะ Lot ที่แสดงคือ Lot ที่ใช้งานอยู่แล้ว"],
      ["ปุ่ม Open", "move", "ย้ายเข้าเมนูท้ายแถว พร้อมทางลัดไปดูโคมและแผนที่"]
    ]
  };

  window.PAGES = PAGES;
})();
