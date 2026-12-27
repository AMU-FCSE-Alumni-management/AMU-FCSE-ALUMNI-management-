/* main.js - shared by every page.
   There is no backend, so the data is saved in the browser (localStorage).
   Later, Django + MySQL can replace getData() and saveData(). */

var STORE = "amuAlumniData2";
var DEPARTMENTS = ["Software Engineering", "Computer Science", "Information Technology", "Information Systems"];
var JOB_STATUS = ["Employed", "Self-employed", "Unemployed"];
var NEWS_TYPES = ["General", "Academic", "Events", "Opportunities"];
var EVENT_TYPES = ["Reunion", "Networking", "Workshop", "Seminar"];

// Sample data (placeholders only)
var SAMPLE = {
  alumni: [
    makePerson(1, "Abel Tesfaye", "AMU001", "Software Engineering", 2024, "Employed", "Junior Developer", "Sample Tech PLC", "Addis Ababa", "approved", "2026-09-04"),
    makePerson(2, "Hana Bekele", "AMU002", "Computer Science", 2023, "Unemployed", "", "", "Arba Minch", "approved", "2026-09-12"),
    makePerson(3, "Dawit Alemu", "AMU003", "Information Technology", 2022, "Self-employed", "Web Designer", "Freelance", "Hawassa", "approved", "2026-10-02"),
    makePerson(4, "Sara Mohammed", "AMU004", "Software Engineering", 2021, "Employed", "QA Engineer", "Sample Bank", "Addis Ababa", "approved", "2026-10-19"),
    makePerson(5, "Yonas Girma", "AMU005", "Information Systems", 2025, "Employed", "System Analyst", "Sample Telecom", "Adama", "approved", "2026-11-05"),
    makePerson(6, "Meron Haile", "AMU006", "Computer Science", 2024, "Employed", "Data Officer", "Sample NGO", "Bahir Dar", "approved", "2026-11-21"),
    makePerson(7, "Kedir Hassan", "AMU007", "Software Engineering", 2025, "Unemployed", "", "", "Jimma", "pending", "2026-12-18"),
    makePerson(8, "Liya Solomon", "AMU008", "Information Technology", 2025, "Employed", "Network Admin", "Sample ISP", "Dire Dawa", "pending", "2026-12-22")
  ],
  announcements: [
    { id: 1, title: "Alumni profile update campaign", body: "All graduates of the faculty are asked to update their employment and contact details.", date: "2026-12-20", category: "General", status: "Published", pinned: true, image: "" },
    { id: 2, title: "Mentorship program for final-year students", body: "Alumni who want to guide final-year students can contact the faculty office.", date: "2026-12-10", category: "Opportunities", status: "Published", pinned: false, image: "" },
    { id: 3, title: "Curriculum feedback invitation", body: "Share your industry experience to help the faculty improve its courses.", date: "2026-11-28", category: "Academic", status: "Published", pinned: false, image: "" }
  ],
  events: [
    makeEvent(1, "FCSE Alumni Reunion", "2027-02-13", "09:00", "17:00", "Arba Minch University, Main Campus", "Reunion", "Meet your classmates and instructors again.", 200),
    makeEvent(2, "Tech Career Networking Day", "2027-03-06", "14:00", "17:30", "FCSE Seminar Hall", "Networking", "Alumni share career experience with students.", 80),
    makeEvent(3, "Software Innovation Workshop", "2027-04-17", "08:30", "16:00", "ICT Center", "Workshop", "A one-day hands-on workshop.", 40),
    makeEvent(4, "Graduate Seminar on Software Careers", "2026-11-14", "10:00", "12:00", "FCSE Seminar Hall", "Seminar", "Graduates talked about their first year at work.", 60)
  ],
  rsvps: [ { eventId: 1, alumniId: 1 }, { eventId: 1, alumniId: 3 }, { eventId: 2, alumniId: 6 }, { eventId: 4, alumniId: 4 } ],
  activity: [
    { text: "Liya Solomon registered and is waiting for approval", date: "2026-12-22" },
    { text: "Announcement published: Alumni profile update campaign", date: "2026-12-20" },
    { text: "Kedir Hassan registered and is waiting for approval", date: "2026-12-18" }
  ]
};

function makePerson(id, name, studentId, department, year, status, job, company, city, approval, registered) {
  return {
    id: id, name: name, studentId: studentId, department: department, year: year,
    status: status, job: job, company: company, city: city, country: "Ethiopia", approval: approval,
    email: name.split(" ")[0].toLowerCase() + "@example.com",
    phone: "0900 000 00" + id,
    bio: "", linkedin: "", website: "", photo: "",
    registered: registered, rejectReason: "", archived: false,
    privacy: "private",            // "private" or "alumni"
    password: "Alumni@123"         // demo password only
  };
}
function makeEvent(id, title, date, start, end, venue, category, description, capacity) {
  return {
    id: id, title: title, date: date, start: start, end: end, venue: venue, category: category,
    organizer: "FCSE Alumni Office", description: description, capacity: capacity, deadline: date, showCount: true
  };
}

/* ---------- Data ---------- */
function getData() {
  var saved = localStorage.getItem(STORE);
  if (saved) return JSON.parse(saved);
  saveData(SAMPLE);
  return JSON.parse(JSON.stringify(SAMPLE));
}
function saveData(data) {
  try {
    localStorage.setItem(STORE, JSON.stringify(data));
    return true;
  } catch (error) {
    toast("The browser storage is full. Use a smaller picture.");
    return false;
  }
}
function newId(list) {
  return list.reduce(function (max, item) { return Math.max(max, item.id); }, 0) + 1;
}
function logActivity(data, text) {
  data.activity.unshift({ text: text, date: today() });
  data.activity = data.activity.slice(0, 20);
}

/* ---------- Small helpers ---------- */
function $(selector) { return document.querySelector(selector); }

// Makes user text safe before putting it inside HTML
function esc(text) {
  var box = document.createElement("div");
  box.textContent = text == null ? "" : text;
  return box.innerHTML.replace(/"/g, "&quot;");
}
function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function today() {
  var d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function initials(name) {
  return name.split(" ").map(function (w) { return w.charAt(0); }).slice(0, 2).join("").toUpperCase();
}
function options(list, selected) {
  return list.map(function (v) {
    return "<option" + (String(v) === String(selected) ? " selected" : "") + ">" + esc(v) + "</option>";
  }).join("");
}
function statusBadge(status) {
  var color = { Employed: "green", "Self-employed": "", Unemployed: "orange", approved: "green", pending: "orange", rejected: "red" }[status];
  return '<span class="badge ' + (color || "") + '">' + esc(status) + "</span>";
}
function toast(message) {
  var box = document.createElement("div");
  box.className = "toast";
  box.setAttribute("role", "status");
  box.textContent = message;
  document.body.appendChild(box);
  setTimeout(function () { box.remove(); }, 2800);
}

// Marks wrong fields red. Returns true when everything is filled correctly.
function validPhone(value) {
  return /^(\+251|0)[79]\d{8}$/.test(value.replace(/[\s-]/g, ""));
}
function validateForm(form) {
  var ok = true;
  form.querySelectorAll("input, select, textarea").forEach(function (field) {
    var value = field.value.trim();
    var bad = !field.checkValidity() || (field.required && !value) || (field.type === "tel" && value && !validPhone(value));
    field.classList.toggle("invalid", bad);
    field.setAttribute("aria-invalid", bad);
    if (bad) ok = false;
  });
  return ok;
}
// Shows a short "working" state on a button, then does the job
function busy(button, label, job) {
  var text = button.textContent;
  button.disabled = true;
  button.textContent = label;
  setTimeout(function () {
    button.disabled = false;
    button.textContent = text;
    job();
  }, 500);
}
// Makes a chosen picture small enough to keep in the browser
function readImage(file, size, done) {
  if (!file || file.type.indexOf("image/") !== 0) { toast("Please choose a picture file."); return; }
  var reader = new FileReader();
  reader.onload = function () {
    var picture = new Image();
    picture.onload = function () {
      var scale = Math.min(1, size / Math.max(picture.width, picture.height));
      var canvas = document.createElement("canvas");
      canvas.width = Math.round(picture.width * scale);
      canvas.height = Math.round(picture.height * scale);
      canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
      done(canvas.toDataURL("image/jpeg", 0.8));
    };
    picture.onerror = function () { toast("This picture could not be opened."); };
    picture.src = reader.result;
  };
  reader.readAsDataURL(file);
}
// Cuts a long list into pages and draws the page buttons
function paginate(list, state, size, box, redraw) {
  var pages = Math.max(1, Math.ceil(list.length / size));
  state.page = Math.min(state.page, pages);
  box.innerHTML = pages < 2 ? "" :
    '<button type="button" class="btn btn-light btn-sm" data-step="-1"' + (state.page === 1 ? " disabled" : "") + ">Previous</button>" +
    "<span>Page " + state.page + " of " + pages + "</span>" +
    '<button type="button" class="btn btn-light btn-sm" data-step="1"' + (state.page === pages ? " disabled" : "") + ">Next</button>";
  box.onclick = function (e) {
    if (!e.target.dataset.step) return;
    state.page += Number(e.target.dataset.step);
    redraw();
  };
  return list.slice((state.page - 1) * size, state.page * size);
}
// Search box, filters and the "Clear filters" button
function watchFilters(state, redraw) {
  var fields = document.querySelectorAll(".toolbar input, .toolbar select");
  fields.forEach(function (el) {
    el.addEventListener("input", function () { state.page = 1; redraw(); });
  });
  if ($("#clearBtn")) $("#clearBtn").onclick = function () {
    fields.forEach(function (el) { el.value = ""; });
    state.page = 1;
    redraw();
  };
}
function downloadCsv(filename, rows) {
  var csv = rows.map(function (row) {
    return row.map(function (value) {
      var text = String(value);
      if (/^[=+\-@]/.test(text)) text = "'" + text;   // stops Excel running it as a formula
      return '"' + text.replace(/"/g, '""') + '"';
    }).join(",");
  }).join("\n");
  var link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  link.download = filename;
  link.click();
}
// Only web addresses are turned into links
function safeLink(url, label) {
  return /^https?:\/\//i.test(url) ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + label + "</a>" : "";
}

/* ---------- Icons (small SVG drawings) ---------- */
var ICONS = {
  home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c.8-4 3.500-6 7-6s6.200 2 7 6M16 4a4 4 0 010 8M18 15c2.200.8 3.500 2.800 4 6"/>',
  news: '<path d="M3 11v3h4l9 5V5L7 11H3zM19 9a4 4 0 010 6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  logout: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V4h6v3M3 13h18"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
}
// Fills every element that has data-icon="name"
function drawIcons() {
  document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.dataset.icon); });
}
function avatar(name, extra, photo) {
  var picture = /^data:image\//.test(photo || "") ? '<img src="' + esc(photo) + '" alt="">' : esc(initials(name));
  return '<span class="avatar ' + (extra || "") + '">' + picture + "</span>";
}
// Never shows the email here, so private contacts cannot leak into a list
function personCell(p) {
  return '<div class="person">' + avatar(p.name, "", p.photo) + "<div><b>" + esc(p.name) + "</b><small>" + esc(p.job || p.department) + "</small></div></div>";
}
// Full profile pop-up, used by the directory and by the administrator
function personDetail(p, showContact, extraRows) {
  var rows = [["Student ID", p.studentId], ["Department", p.department], ["Graduation year", p.year], ["Employment", p.status],
    ["Job title", p.job], ["Company", p.company], ["City", p.city], ["Country", p.country],
    ["Email", showContact ? p.email : "🔒 Private"], ["Phone", showContact ? p.phone : "🔒 Private"]].concat(extraRows || []);
  var links = safeLink(p.linkedin, "LinkedIn") + " " + safeLink(p.website, "Portfolio / website");
  return '<div class="profile-head">' + avatar(p.name, "big", p.photo) + "<div><h2>" + esc(p.name) + '</h2><p class="muted">' +
    esc(p.job || p.department) + "</p></div></div>" + (p.bio ? "<p>" + esc(p.bio) + "</p>" : "") +
    '<ul class="list">' + rows.map(function (r) {
      return '<li><span class="muted">' + r[0] + "</span><b>" + esc(r[1] || "—") + "</b></li>";
    }).join("") + "</ul>" + (links.trim() ? '<p class="links">' + links + "</p>" : "");
}
// Employment status shown as simple bars
function statusBars(people) {
  if (!people.length) return '<p class="muted">No data to show yet.</p>';
  return JOB_STATUS.map(function (status) {
    var count = people.filter(function (p) { return p.status === status; }).length;
    return progressRow(status, count, people.length);
  }).join("");
}
function progressRow(label, count, total) {
  var percent = total ? Math.round(count / total * 100) : 0;
  return "<p><b>" + esc(label) + "</b> — " + count + " (" + percent + '%)</p><div class="progress"><i style="width:' + percent + '%"></i></div>';
}

drawIcons();

/* ---------- Cards used on several pages ---------- */
function newestNews(data) {
  return data.announcements.filter(function (a) { return a.status === "Published"; })
    .sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; });
}
function upcomingEvents(data) {
  return data.events.filter(function (e) { return e.date >= today(); })
    .sort(function (a, b) { return a.date.localeCompare(b.date); });
}
function newsImage(a) {
  return /^data:image\//.test(a.image || "") ? '<img class="news-image" src="' + esc(a.image) + '" alt="">' : "";
}
function announcementCard(a, extra) {
  return '<article class="card' + (a.pinned ? " pinned" : "") + '">' + newsImage(a) + '<span class="badge">' + formatDate(a.date) + "</span> " +
    '<span class="badge orange">' + esc(a.category) + "</span>" + (a.pinned ? ' <span class="badge green">Pinned</span>' : "") +
    "<h3>" + esc(a.title) + '</h3><p class="muted">' + esc(a.body) + "</p>" + (extra || "") + "</article>";
}
function eventCard(e, extra) {
  var d = new Date(e.date + "T00:00:00");
  return '<article class="card event"><div class="date-box"><b>' + d.getDate() + "</b><span>" +
    d.toLocaleString("en-GB", { month: "short" }) + "</span></div><div><h3>" + esc(e.title) +
    '</h3><p class="meta">' + icon("pin") + esc(e.venue) + '</p><p class="meta">' + icon("calendar") + formatDate(e.date) + " · " +
    esc(e.start) + "–" + esc(e.end) + '</p><p class="meta">' + icon("users") + esc(e.organizer) + "</p><p>" + esc(e.description) + "</p>" +
    (extra || "") + "</div></article>";
}
function yearChart(people) {
  if (!people.length) return '<p class="muted">No data to show yet.</p>';
  var count = {};
  people.forEach(function (p) { count[p.year] = (count[p.year] || 0) + 1; });
  var max = Math.max.apply(null, Object.values(count).concat(1));
  return '<div class="chart">' + Object.keys(count).sort().map(function (year) {
    return '<div class="bar" title="' + year + ": " + count[year] + ' alumni"><b>' + count[year] + '</b><i style="height:' + (count[year] / max) * 75 + '%"></i>' + year + "</div>";
  }).join("") + "</div>";
}

/* ---------- Mobile menu (public pages) ---------- */
var menuButton = $("#navToggle");
if (menuButton) {
  menuButton.addEventListener("click", function () { $("#navLinks").classList.toggle("open"); });
  $("#navLinks").addEventListener("click", function () { $("#navLinks").classList.remove("open"); });
}

/* ---------- Phones: bottom menu and tables as cards ---------- */
var SHORT_NAMES = { "Dashboard": "Home", "My Profile": "Profile", "Alumni Directory": "Directory", "Alumni Records": "Records", "Announcements": "News" };

// Copies the first sidebar links into a menu at the bottom of the screen
function mobileTabs() {
  var bar = $("#tabbar");
  if (!bar) {
    bar = document.createElement("nav");
    bar.id = "tabbar";
    bar.className = "tabbar";
    document.body.appendChild(bar);
  }
  var links = Array.prototype.slice.call(document.querySelectorAll(".sidebar nav .link"), 0, 4);
  bar.innerHTML = links.map(function (link) {
    var text = link.childNodes[1].textContent.trim();
    return '<a class="' + (link.classList.contains("active") ? "active" : "") + '" href="' + link.getAttribute("href") + '">' +
      link.querySelector("svg").outerHTML + "<span>" + (SHORT_NAMES[text] || text) + "</span></a>";
  }).join("") + '<button type="button" id="moreBtn">' + icon("menu") + "<span>More</span></button>";
  $("#moreBtn").onclick = function (e) { e.stopPropagation(); $("#sidebar").classList.toggle("open"); };
}

// Gives every table cell its column name, so a row can be shown as a card on phones
document.querySelectorAll("table").forEach(function (table) {
  var body = table.querySelector("tbody");
  var names = Array.prototype.map.call(table.querySelectorAll("th"), function (th) { return th.textContent; });
  new MutationObserver(function () {
    body.querySelectorAll("tr").forEach(function (row) {
      Array.prototype.forEach.call(row.children, function (cell, i) { cell.dataset.label = names[i] || ""; });
    });
  }).observe(body, { childList: true });
});

/* ---------- Inside pages: matching picture and intro for each menu item ---------- */
var INTROS = {
  "profile": ["Keep your profile current", "Your classmates and the faculty see what you share here."],
  "account": ["Keep your account safe", "Change your password whenever you need to."],
  "directory": ["Find your classmates", "Search graduates by name, year, department or company."],
  "announcements": ["News from the faculty", "Official notices for FCSE alumni."],
  "events": ["Meet each other again", "Reunions, workshops and networking days."],
  "alumni": ["Alumni records", "Look up and manage the records of graduates."],
  "approvals": ["Who is waiting?", "Check each registration before you activate it."],
  "reports": ["The numbers at a glance", "Graduation, employment and event figures."]
};
var ADMIN_INTROS = {
  "announcements": ["Tell the alumni what is new", "Write, publish, edit and remove announcements."],
  "events": ["Plan the next gathering", "Create events and see who has registered."]
};

function decoratePage(page, isAdmin, name, role) {
  // Your name and picture at the bottom of the sidebar
  $("#logoutBtn").insertAdjacentHTML("beforebegin",
    '<div class="side-user">' + avatar(name) + "<div><b>" + esc(name) + "</b><small>" + esc(role) + "</small></div></div>");
  $("#sidebar nav").insertAdjacentHTML("afterbegin", '<span class="menu-title">Menu</span>');

  var picture = '<img class="art" src="../images/art/' + page + '.svg" alt="">';
  if (page === "dashboard") {
    if (!$(".welcome .art")) $(".welcome").insertAdjacentHTML("beforeend", picture);
    return;
  }
  var text = (isAdmin && ADMIN_INTROS[page]) || INTROS[page];
  if ($("#pageIntro")) $("#pageIntro").remove();
  $(".topbar").insertAdjacentHTML("afterend",
    '<header class="page-intro" id="pageIntro"><div><h2>' + text[0] + "</h2><p>" + text[1] + "</p></div>" + picture + "</header>");
}

/* ---------- Home page ---------- */
if (document.body.dataset.page === "home") {
  var data = getData();
  var members = data.alumni.filter(function (p) { return p.approval === "approved" && !p.archived; });
  var news = newestNews(data);
  var events = upcomingEvents(data);
  $("#statAlumni").textContent = members.length;
  $("#statDepartments").textContent = DEPARTMENTS.length;
  $("#statEvents").textContent = events.length;
  $("#statNews").textContent = news.length;
  $("#homeNews").innerHTML = news.slice(0, 6).map(function (a) { return announcementCard(a); }).join("") || '<p class="muted">No announcements yet.</p>';
  $("#homeEvents").innerHTML = events.map(function (e) { return eventCard(e); }).join("") || '<p class="muted">No upcoming events yet.</p>';

  // "Find your classmates": shows only the number, never private details
  var years = members.map(function (p) { return p.year; })
    .filter(function (v, i, all) { return all.indexOf(v) === i; }).sort();
  $("#findDept").insertAdjacentHTML("beforeend", options(DEPARTMENTS));
  $("#findYear").insertAdjacentHTML("beforeend", options(years));
  var countMatches = function () {
    var found = members.filter(function (p) {
      return (!$("#findDept").value || p.department === $("#findDept").value) &&
        (!$("#findYear").value || String(p.year) === $("#findYear").value);
    }).length;
    $("#findCount").textContent = found;
    $("#findLabel").textContent = found === 1 ? "graduate registered" : "graduates registered";
  };
  $("#findDept").addEventListener("change", countMatches);
  $("#findYear").addEventListener("change", countMatches);
  countMatches();
}
