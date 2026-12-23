/* Fake data only. No real customers, devices or credentials. */
(function () {
  var zones = ["ถนนสายหลัก", "สวนสาธารณะ", "ตลาดเทศบาล", "ซอยชุมชน", "ลานจอดรถ"];
  var tags = ["ทางเดิน", "แยกไฟแดง", "ลานกิจกรรม", "ทางเข้า"];
  var lots = ["LOT-2026-A", "LOT-2026-B", "LOT-2026-C"];
  var states = ["online", "online", "online", "online", "offline", "online", "fault", "online"];
  var seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  var devices = [];
  for (var i = 1; i <= 48; i++) {
    var st = states[i % states.length];
    var on = st === "online" && rnd() > 0.25;
    devices.push({
      id: "SP-" + String(1000 + i),
      node: "N" + String(52000 + i * 7),
      imei: "86" + String(Math.floor(1e12 + rnd() * 8e12)),
      zone: zones[i % zones.length],
      tag: tags[i % tags.length],
      lot: lots[i % lots.length],
      customer: "เทศบาลตัวอย่าง",
      state: st,
      on: on,
      dim: on ? [100, 80, 60, 40][i % 4] : 0,
      power: on ? Math.round(40 + rnd() * 70) : 0,
      voltage: st === "offline" ? null : Math.round(2180 + rnd() * 60) / 10,
      current: on ? Math.round(rnd() * 50) / 100 + 0.15 : 0,
      pf: on ? Math.round(88 + rnd() * 11) / 100 : null,
      energy: Math.round(rnd() * 400) / 10 + 3,
      sim: "2027-" + String(1 + (i % 12)).padStart(2, "0") + "-15",
      kind: i % 16 === 0 ? "cabinet" : "lamp",
      model: i % 3 === 0 ? "LED-120" : "LED-60",
      minDim: 10, /* brief: dims down to about 10% · 0 = off */
      real: false,
      kwhToday: on ? Math.round((0.3 + rnd() * 0.9) * 100) / 100 : 0,
      lastSeen: st === "offline" ? (2 + (i % 9)) + " ชม.ที่แล้ว" : (i % 5 + 1) + " นาทีที่แล้ว",
      x: 8 + rnd() * 84,
      y: 10 + rnd() * 78
    });
  }
  /* demo kit: 3 real lamps (one controller each), the rest are sim */
  devices.filter(function (d) { return d.kind === "lamp" && d.state === "online"; }).slice(0, 3).forEach(function (d) { d.real = true; d.lastSeen = "10 วินาทีที่แล้ว"; });
  function count(s) { return devices.filter(function (d) { return d.state === s; }).length; }
  var zoneRows = zones.map(function (z, idx) {
    var ds = devices.filter(function (d) { return d.zone === z; });
    var energy = ds.reduce(function (a, d) { return a + d.energy; }, 0);
    return {
      zone: z, lamps: ds.length,
      energy: Math.round(energy * 10) / 10,
      average: Math.round(ds.reduce(function (a, d) { return a + d.power; }, 0) / ds.length),
      pf: Math.round((0.9 + idx * 0.015) * 100) / 100,
      peak: Math.max.apply(null, ds.map(function (d) { return d.power; })),
      coverage: 100 - idx * 3 - (idx === 3 ? 9 : 0)
    };
  });
  var months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
  var budget = months.map(function (m, i) {
    var target = 4200 + Math.round(Math.cos(i / 2) * 400);
    var actual = i < 11 ? Math.round(target * (0.85 + ((i * 37) % 25) / 100)) : Math.round(target * 0.62);
    return { month: m, target: target, actual: actual };
  });
  /* multi-year energy (fake): 2026 Dec is month-to-date; lamp count grows each year */
  var yearly = [
    { year: 2024, lamps: 40, f: 1.21 },
    { year: 2025, lamps: 44, f: 1.12 },
    { year: 2026, lamps: 48, f: 1 }
  ].map(function (y) {
    var m = budget.map(function (b, i) { return y.year === 2026 ? b.actual : Math.round(b.actual / (i < 11 ? 1 : 0.62) * y.f * (0.97 + ((i * 13 + y.year) % 7) / 100)); });
    return { year: y.year, lamps: y.lamps, months: m, partial: y.year === 2026 };
  });
  var hours = [];
  for (var h = 0; h < 24; h++) {
    var night = h >= 18 || h < 6;
    hours.push({ h: h, total: night ? 2400 + Math.round(Math.sin(h) * 300 + 300) : 60 + (h % 3) * 20 });
  }
  /* status keys follow DeviceCommand: accepted → delivered → confirmed | expired | failed(publish_failed) */
  var commands = [
    { when: "22 ธ.ค. 18:02", device: "โซน ถนนสายหลัก", cmd: "เปิด", source: "ตารางเวลา 18:00", state: "confirmed", detail: "9/9 ดวง", actor: "ระบบ" },
    { when: "22 ธ.ค. 17:58", device: "โซน ถนนสายหลัก", cmd: "หรี่ 20%", source: "สั่งกลุ่ม", state: "partial", detail: "สำเร็จ 8 · ไม่ตอบ 1", actor: "เจ้าหน้าที่ A" },
    { when: "22 ธ.ค. 17:41", device: "SP-1012", cmd: "ปิด", source: "หมุดแผนที่", state: "delivered", detail: "ส่งถึงโคม รอยืนยัน", actor: "เจ้าหน้าที่ B" },
    { when: "22 ธ.ค. 17:40", device: "SP-1025", cmd: "หรี่ 5%", source: "สั่งรายดวง", state: "rejected", detail: "ต่ำกว่าขั้นต่ำ 10%", actor: "เจ้าหน้าที่ B" },
    { when: "22 ธ.ค. 16:15", device: "SP-1020", cmd: "เปิด", source: "สั่งรายดวง", state: "expired", detail: "โคมไม่ตอบใน 90 วิ", actor: "เจ้าหน้าที่ A" },
    { when: "22 ธ.ค. 15:02", device: "SP-1007", cmd: "เปิด", source: "สั่งรายดวง", state: "failed", detail: "ส่งไม่ออก (broker ไม่ตอบ)", actor: "เจ้าหน้าที่ A" },
    { when: "22 ธ.ค. 15:01", device: "SP-1003", cmd: "หรี่ 60%", source: "สั่งรายดวง", state: "accepted", detail: "รอส่ง", actor: "เจ้าหน้าที่ A" },
    { when: "21 ธ.ค. 06:01", device: "โซน สวนสาธารณะ", cmd: "ปิด", source: "ตารางเวลา 06:00", state: "confirmed", detail: "10/10 ดวง", actor: "ระบบ" }
  ];
  var schedules = [
    { zone: "ถนนสายหลัก", at: "22 ธ.ค. 18:00", action: "เปิด", state: "confirmed", detail: "9/9 ดวง" },
    { zone: "ถนนสายหลัก", at: "22 ธ.ค. 23:00", action: "หรี่ 50%", state: "pending", detail: "จะส่งอีก 5 ชม." },
    { zone: "ถนนสายหลัก", at: "22 ธ.ค. 06:00", action: "ปิด", state: "partial", detail: "8/9 · 1 หมดเวลา" },
    { zone: "ถนนสายหลัก", at: "21 ธ.ค. 18:00", action: "เปิด", state: "confirmed", detail: "9/9 ดวง" }
  ];
  var audit = [
    { time: "22 ธ.ค. 18:05", actor: "admin@example.test", account: "เทศบาลตัวอย่าง", event: "สั่งงาน", activity: "DIM 80% โซน ถนนสายหลัก", target: "Zone", source: "การจัดการ", status: "สำเร็จ" },
    { time: "22 ธ.ค. 17:31", actor: "staff-a@example.test", account: "เทศบาลตัวอย่าง", event: "เข้าสู่ระบบ", activity: "Sign-in", target: "User", source: "การยืนยันตัวตน", status: "สำเร็จ" },
    { time: "22 ธ.ค. 16:20", actor: "staff-b@example.test", account: "เทศบาลตัวอย่าง", event: "แก้ไข", activity: "เปลี่ยนงบเดือน ธ.ค.", target: "Budget", source: "การจัดการ", status: "สำเร็จ" },
    { time: "22 ธ.ค. 15:02", actor: "unknown", account: "-", event: "เข้าสู่ระบบ", activity: "Sign-in", target: "User", source: "การยืนยันตัวตน", status: "ล้มเหลว" },
    { time: "21 ธ.ค. 10:44", actor: "admin@example.test", account: "เทศบาลตัวอย่าง", event: "ส่งออก", activity: "รายงานพลังงาน PDF", target: "Report", source: "การจัดการ", status: "สำเร็จ" }
  ];
  audit.push({ time: "21 ธ.ค. 17:59", actor: "staff-a@example.test", account: "เทศบาลตัวอย่าง", event: "ออกจากระบบ", activity: "Sign-out", target: "User", source: "การยืนยันตัวตน", status: "สำเร็จ" });
  var users = [
    { name: "ผู้ดูแลตัวอย่าง", email: "admin@example.test", role: "Customer Admin", status: "ใช้งาน", last: "วันนี้ 18:05" },
    { name: "เจ้าหน้าที่ A", email: "staff-a@example.test", role: "Operator", status: "ใช้งาน", last: "วันนี้ 17:31" },
    { name: "เจ้าหน้าที่ B", email: "staff-b@example.test", role: "Operator", status: "ใช้งาน", last: "วันนี้ 16:20" },
    { name: "ผู้ตรวจ", email: "viewer@example.test", role: "Viewer", status: "รอตอบรับคำเชิญ", last: "-" },
    { name: "อดีตพนักงาน", email: "former@example.test", role: "Operator", status: "ปิดใช้งาน", last: "3 พ.ย." }
  ];
  var lotRows = lots.map(function (l, i) {
    return { lot: l, customer: "เทศบาลตัวอย่าง", pkg: "Standard r" + (i + 2), qty: [20, 20, 10][i],
      mapped: devices.filter(function (d) { return d.lot === l; }).length, expires: ["2027-03-31", "2027-09-30", "2026-12-31"][i],
      days: [99, 282, 9][i] };
  });
  window.MOCK = {
    zones: zones, tags: tags, lots: lots, devices: devices, zoneRows: zoneRows, budget: budget, hours: hours,
    commands: commands, schedules: schedules, yearly: yearly, audit: audit, users: users, lotRows: lotRows,
    totals: { total: devices.length, online: count("online"), offline: count("offline"), fault: count("fault"),
      lampsOn: devices.filter(function (d) { return d.on; }).length,
      powerKw: Math.round(devices.reduce(function (a, d) { return a + d.power; }, 0) / 100) / 10,
      energyToday: Math.round(devices.reduce(function (a, d) { return a + d.energy; }, 0)) }
  };
})();
