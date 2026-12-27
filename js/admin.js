/* admin.js - sidebar and all pages inside the admin/ folder.
   The faculty representative can only view the dashboard, records and reports. */
(function () {
  var user = requireRole(["admin", "faculty"]);
  if (!user) return;

  var page = document.body.dataset.page;
  var isAdmin = user.role === "admin";
  if (!isAdmin && ["dashboard", "alumni", "reports"].indexOf(page) === -1) {
    location.replace("dashboard.html");
    return;
  }
  var data = getData();
  buildLayout();

  /* ---------- Sidebar and top bar ---------- */
  function buildLayout() {
    var menu = [
      ["dashboard", "home", "Dashboard", true], ["alumni", "users", "Alumni Records", true], ["approvals", "check", "Approvals"],
      ["announcements", "news", "Announcements"], ["events", "calendar", "Events"], ["reports", "chart", "Reports", true]
    ];
    $("#sidebar").innerHTML =
      '<a class="brand" href="dashboard.html"><img src="../images/amu-logo.png" alt=""><span>AMU FCSE<small>' +
      (isAdmin ? "Admin Panel" : "Faculty View") + "</small></span></a><nav>" +
      menu.filter(function (m) { return isAdmin || m[3]; }).map(function (m) {
        var count = m[0] === "approvals" ? byApproval("pending").length : 0;
        return '<a class="link' + (m[0] === page ? " active" : "") + '" href="' + m[0] + '.html">' + icon(m[1]) + m[2] +
          (count ? ' <span class="badge">' + count + "</span>" : "") + "</a>";
      }).join("") +
      '</nav><button class="link" id="logoutBtn">' + icon("logout") + "Logout</button>";

    $("#userBox").innerHTML = "<div><b>" + esc(user.name) + '</b><br><small class="muted">' + (isAdmin ? "Administrator" : "Faculty representative") + "</small></div>" + avatar(user.name);
    $("#sideToggle").innerHTML = icon("menu");
    $("#logoutBtn").onclick = logout;
    decoratePage(page, isAdmin, user.name, isAdmin ? "Administrator" : "Faculty representative");
    mobileTabs();
    $("#sideToggle").onclick = function (e) { e.stopPropagation(); $("#sidebar").classList.toggle("open"); };
    document.addEventListener("click", function (e) {
      if (!$("#sidebar").contains(e.target)) $("#sidebar").classList.remove("open");
    });
    if (!isAdmin) document.querySelectorAll(".admin-only").forEach(function (el) { el.classList.add("hidden"); });
  }

  function byApproval(state) {
    return data.alumni.filter(function (p) { return p.approval === state && !p.archived; });
  }
  function countStatus(list, status) {
    return list.filter(function (p) { return p.status === status; }).length;
  }
  function find(list, id) {
    return list.find(function (item) { return item.id === id; });
  }
  function button(action, id, label, style) {
    return '<button type="button" class="btn btn-sm ' + (style || "btn-light") + '" data-action="' + action + '" data-id="' + id + '">' + label + "</button> ";
  }
  // Runs handler(action, id) when a button inside the box is clicked
  function onAction(selector, handler) {
    $(selector).addEventListener("click", function (e) {
      var target = e.target.closest("[data-action]");
      if (target) handler(target.dataset.action, Number(target.dataset.id));
    });
  }
  function openDetail(html) {
    $("#detail").innerHTML = html;
    $("#viewBox").showModal();
  }
  function showPerson(p) {
    var extra = [["Registered on", formatDate(p.registered)], ["Account state", p.archived ? "archived" : p.approval]];
    if (p.rejectReason) extra.push(["Rejection reason", p.rejectReason]);
    openDetail(personDetail(p, true, extra));
  }
  function joined(eventId) {
    return data.rsvps.filter(function (r) { return r.eventId === eventId; })
      .map(function (r) { return find(data.alumni, r.alumniId); }).filter(Boolean);
  }
  if ($("#closeView")) $("#closeView").onclick = function () { $("#viewBox").close(); };

  /* ---------- Dashboard ---------- */
  if (page === "dashboard") {
    var members = byApproval("approved");
    var pending = byApproval("pending").length;
    $("#welcomeName").textContent = user.name;
    $("#roleLabel").textContent = isAdmin ? "Administrator" : "Faculty representative · view only";
    $("#kpiTotal").textContent = members.length;
    $("#kpiEmployed").textContent = members.length - countStatus(members, "Unemployed");
    $("#kpiUnemployed").textContent = countStatus(members, "Unemployed");
    $("#kpiPending").textContent = pending;
    if (isAdmin && pending) {
      $("#pendingAlert").classList.remove("hidden");
      $("#pendingAlert").innerHTML = "<b>" + pending + " registration(s) waiting for your approval.</b> Review them now →";
    }
    $("#chart").innerHTML = yearChart(members);
    $("#donut").innerHTML = statusBars(members);
    $("#departments").innerHTML = DEPARTMENTS.map(function (d) {
      return progressRow(d, members.filter(function (p) { return p.department === d; }).length, members.length);
    }).join("");
    $("#latestNews").innerHTML = newestNews(data).slice(0, 4).map(function (a) {
      return "<li><span>" + esc(a.title) + '</span><small class="muted">' + formatDate(a.date) + "</small></li>";
    }).join("") || '<li class="muted">No announcements yet.</li>';
    $("#recent").innerHTML = data.activity.slice(0, 6).map(function (x) {
      return "<li><span>" + esc(x.text) + '</span><small class="muted">' + formatDate(x.date) + "</small></li>";
    }).join("") || '<li class="muted">No activity yet.</li>';
  }

  /* ---------- Alumni records ---------- */
  if (page === "alumni") {
    var form = $("#recordForm");
    var fields = ["name", "studentId", "email", "phone", "year", "department", "status", "job", "company", "city", "country"];
    var editing = null;
    var state = { page: 1 };

    $("#fDepartment").insertAdjacentHTML("beforeend", options(DEPARTMENTS));
    $("#fStatus").insertAdjacentHTML("beforeend", options(JOB_STATUS));
    $("#fYear").insertAdjacentHTML("beforeend", options(data.alumni.map(function (p) { return p.year; })
      .filter(function (v, i, all) { return all.indexOf(v) === i; }).sort()));
    $("#department").innerHTML = options(DEPARTMENTS);
    $("#status").innerHTML = options(JOB_STATUS);
    $("#year").max = new Date().getFullYear() + 1;
    // Dashboard cards open this page already filtered
    var asked = new URLSearchParams(location.search).get("status");
    if (asked) $("#fStatus").value = asked;

    var draw = function () {
      var search = $("#search").value.trim().toLowerCase();
      var status = $("#fStatus").value;
      var archived = isAdmin && $("#fState").value === "archived";
      var found = data.alumni.filter(function (p) {
        return p.approval === "approved" && !!p.archived === archived &&
          [p.name, p.studentId, p.company, p.job].join(" ").toLowerCase().indexOf(search) !== -1 &&
          (!$("#fYear").value || String(p.year) === $("#fYear").value) &&
          (!$("#fDepartment").value || p.department === $("#fDepartment").value) &&
          (!status || (status === "working" ? p.status !== "Unemployed" : p.status === status));
      });
      $("#count").textContent = found.length + (archived ? " archived records" : " records");
      $("#rows").innerHTML = paginate(found, state, 8, $("#pager"), draw).map(function (p) {
        return "<tr><td>" + personCell(p) + "</td><td>" + esc(p.studentId) + "</td><td>" + esc(p.department) +
          "</td><td>" + esc(p.year) + "</td><td>" + statusBadge(p.status) + "</td><td>" + button("view", p.id, "View") +
          (isAdmin ? button("edit", p.id, "Edit") + button("archive", p.id, p.archived ? "Restore" : "Archive") +
            button("delete", p.id, "Delete", "btn-red") : "") + "</td></tr>";
      }).join("") || '<tr><td colspan="6" class="empty">No records found. Try "Clear filters".</td></tr>';
    };

    var openForm = function (person) {
      editing = person;
      form.reset();
      $("#recordError").textContent = "";
      form.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
      $("#formTitle").textContent = person ? "Edit alumni record" : "Add alumni record";
      if (person) fields.forEach(function (f) { $("#" + f).value = person[f] || ""; });
      else $("#country").value = "Ethiopia";
      $("#editBox").showModal();
    };

    watchFilters(state, draw);
    $("#addBtn").onclick = function () { openForm(null); };
    $("#cancelBtn").onclick = function () { $("#editBox").close(); };

    onAction("#rows", function (action, id) {
      var person = find(data.alumni, id);
      if (action === "view") showPerson(person);
      if (!isAdmin) return;
      if (action === "edit") openForm(person);
      if (action === "archive" && confirm((person.archived ? "Restore " : "Archive (deactivate) ") + person.name + "?")) {
        person.archived = !person.archived;
        logActivity(data, person.name + (person.archived ? " was archived" : " was restored"));
        saveData(data);
        draw();
        toast(person.archived ? "Record archived." : "Record restored.");
      }
      if (action === "delete" && confirm("Delete the record of " + person.name + " permanently? This cannot be undone.")) {
        data.alumni = data.alumni.filter(function (p) { return p.id !== id; });
        data.rsvps = data.rsvps.filter(function (r) { return r.alumniId !== id; });
        logActivity(data, "Record deleted: " + person.name);
        saveData(data);
        draw();
        toast("Record deleted.");
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var error = $("#recordError");
      error.textContent = "";
      if (!validateForm(form)) { error.textContent = "Please fix the highlighted fields (check email, phone and year)."; return; }
      var values = {};
      fields.forEach(function (f) { values[f] = $("#" + f).value.trim(); });
      values.year = Number(values.year);

      var duplicate = data.alumni.some(function (p) {
        return p !== editing && (p.email.toLowerCase() === values.email.toLowerCase() || p.studentId.toLowerCase() === values.studentId.toLowerCase());
      });
      if (duplicate) { error.textContent = "This email or student ID already exists."; return; }

      if (editing) Object.assign(editing, values);
      else data.alumni.push(Object.assign(makePerson(newId(data.alumni), values.name, values.studentId, values.department,
        values.year, values.status, "", "", "", "approved", today()), values));
      logActivity(data, (editing ? "Record updated: " : "Record added: ") + values.name);
      saveData(data);
      $("#editBox").close();
      draw();
      toast("Record saved.");
    });
    draw();
  }

  /* ---------- Approvals ---------- */
  if (page === "approvals") {
    var shown = "pending";
    var rejecting = null;
    var drawList = function () {
      var rows = byApproval(shown).sort(function (a, b) { return b.registered.localeCompare(a.registered); });
      $("#count").textContent = rows.length + " " + shown;
      $("#rows").innerHTML = rows.map(function (p) {
        return "<tr><td>" + personCell(p) + "</td><td>" + esc(p.studentId) + "</td><td>" + formatDate(p.registered) +
          "</td><td>" + esc(p.department) + "</td><td>" + esc(p.year) + "</td><td>" + button("view", p.id, "View") +
          (shown !== "approved" ? button("approve", p.id, "Approve", " ") : "") +
          (shown === "pending" ? button("reject", p.id, "Reject", "btn-red") : "") + "</td></tr>";
      }).join("") || '<tr><td colspan="6" class="empty">No ' + shown + " registrations.</td></tr>";
    };
    var decide = function (person, result) {
      person.approval = result;
      logActivity(data, person.name + " was " + result);
      saveData(data);
      drawList();
      buildLayout();
      toast(person.name + " was " + result + ".");
    };
    document.querySelectorAll("[data-state]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        shown = tab.dataset.state;
        document.querySelectorAll("[data-state]").forEach(function (b) { b.classList.toggle("on", b === tab); });
        drawList();
      });
    });
    onAction("#rows", function (action, id) {
      var person = find(data.alumni, id);
      if (action === "view") showPerson(person);
      if (action === "approve" && confirm("Approve the account of " + person.name + "?")) {
        person.rejectReason = "";
        decide(person, "approved");
      }
      if (action === "reject") {
        rejecting = person;
        $("#rejectForm").reset();
        $("#reason").classList.remove("invalid");
        $("#rejectTitle").textContent = "Reject " + person.name;
        $("#rejectBox").showModal();
      }
    });
    $("#cancelReject").onclick = function () { $("#rejectBox").close(); };
    $("#rejectForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateForm($("#rejectForm"))) return;
      rejecting.rejectReason = $("#reason").value.trim();
      $("#rejectBox").close();
      decide(rejecting, "rejected");
    });
    drawList();
  }

  /* ---------- Announcements ---------- */
  if (page === "announcements") {
    var newsForm = $("#newsForm");
    var current = null;    // the announcement being edited
    var image = "";
    $("#category").innerHTML = options(NEWS_TYPES);

    var fromForm = function () {
      return { title: $("#title").value.trim(), body: $("#body").value.trim(), category: $("#category").value,
        pinned: $("#pinned").checked, image: image };
    };
    var drawNews = function () {
      $("#rows").innerHTML = data.announcements.slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; }).map(function (a) {
        return "<li><div><b>" + esc(a.title) + '</b><br><small class="muted">' + formatDate(a.date) + " · " + esc(a.category) +
          (a.pinned ? " · pinned" : "") + '</small></div><div class="actions"><span class="badge ' + (a.status === "Published" ? "green" : "orange") + '">' +
          esc(a.status) + "</span>" + button("edit", a.id, "Edit") + button("delete", a.id, "Delete", "btn-red") + "</div></li>";
      }).join("") || '<li class="muted">No announcements yet.</li>';
    };
    $("#image").onchange = function () {
      readImage(this.files[0], 800, function (result) { image = result; toast("Image added."); });
    };
    $("#previewBtn").onclick = function () {
      if (!validateForm(newsForm)) { toast("Add a title and a description first."); return; }
      openDetail(announcementCard(Object.assign(fromForm(), { date: today() })));
    };
    newsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateForm(newsForm)) { toast("Add a title and a description."); return; }
      var status = (e.submitter && e.submitter.value) || "Published";
      var values = Object.assign(fromForm(), { status: status });
      if (current) {
        if (current.status === "Draft" && status === "Published") current.date = today();
        Object.assign(current, values);
      } else data.announcements.push(Object.assign({ id: newId(data.announcements), date: today() }, values));
      logActivity(data, "Announcement " + (status === "Draft" ? "saved as draft: " : "published: ") + values.title);
      if (!saveData(data)) return;
      newsForm.reset();
      drawNews();
      toast(status === "Draft" ? "Draft saved." : "Announcement published.");
    });
    newsForm.addEventListener("reset", function () {
      current = null;
      image = "";
      $("#formTitle").textContent = "Create announcement";
    });
    onAction("#rows", function (action, id) {
      var item = find(data.announcements, id);
      if (action === "edit") {
        newsForm.reset();
        current = item;
        image = item.image;
        ["title", "body", "category"].forEach(function (f) { $("#" + f).value = item[f]; });
        $("#pinned").checked = item.pinned;
        $("#formTitle").textContent = "Edit announcement";
        newsForm.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (action === "delete" && confirm('Delete "' + item.title + '"?')) {
        data.announcements = data.announcements.filter(function (x) { return x.id !== id; });
        saveData(data);
        newsForm.reset();
        drawNews();
        toast("Announcement deleted.");
      }
    });
    drawNews();
  }

  /* ---------- Events ---------- */
  if (page === "events") {
    var eventForm = $("#eventForm");
    var currentEvent = null;
    var names = ["title", "category", "organizer", "date", "venue", "start", "end", "deadline", "capacity", "description"];
    $("#category").innerHTML = options(EVENT_TYPES);

    var clearForm = function () {
      currentEvent = null;
      $("#formTitle").textContent = "Create event";
      $("#eventError").textContent = "";
      $("#date").min = today();
      setTimeout(function () { $("#organizer").value = "FCSE Alumni Office"; $("#showCount").checked = true; });
    };
    var eventState = function (e) {
      if (e.date < today()) return ["Past", "orange"];
      if (e.capacity && joined(e.id).length >= e.capacity) return ["Full", "red"];
      if (e.deadline && e.deadline < today()) return ["Closed", "orange"];
      return ["Open", "green"];
    };
    var drawAll = function () {
      $("#rows").innerHTML = data.events.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).map(function (e) {
        var s = eventState(e);
        return "<li><div><b>" + esc(e.title) + '</b><br><small class="muted">' + formatDate(e.date) + " · " + esc(e.start) + " · " + esc(e.venue) +
          '</small></div><div class="actions"><span class="badge ' + s[1] + '">' + s[0] + "</span>" +
          button("list", e.id, joined(e.id).length + " participants") + button("edit", e.id, "Edit") + button("delete", e.id, "Delete", "btn-red") + "</div></li>";
      }).join("") || '<li class="muted">No events yet.</li>';
    };
    eventForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var error = $("#eventError");
      error.textContent = "";
      // An old event may keep its old date while you edit its other details
      $("#date").min = currentEvent && $("#date").value === currentEvent.date ? "" : today();
      if (!validateForm(eventForm)) { error.textContent = "Fill the highlighted fields. The date cannot be in the past."; return; }
      var values = {};
      names.forEach(function (f) { values[f] = $("#" + f).value.trim(); });
      values.capacity = values.capacity ? Number(values.capacity) : "";
      values.showCount = $("#showCount").checked;
      if (values.end <= values.start) { error.textContent = "The end time must be after the start time."; return; }
      if (values.deadline > values.date) { error.textContent = "The registration deadline cannot be after the event date."; return; }

      if (currentEvent) Object.assign(currentEvent, values);
      else data.events.push(Object.assign({ id: newId(data.events) }, values));
      logActivity(data, "Event saved: " + values.title);
      saveData(data);
      eventForm.reset();
      drawAll();
      toast("Event saved.");
    });
    eventForm.addEventListener("reset", clearForm);
    onAction("#rows", function (action, id) {
      var item = find(data.events, id);
      if (action === "edit") {
        eventForm.reset();
        currentEvent = item;
        setTimeout(function () {
          names.forEach(function (f) { $("#" + f).value = item[f]; });
          $("#showCount").checked = item.showCount;
          $("#date").min = "";
        });
        $("#formTitle").textContent = "Edit event";
        eventForm.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (action === "delete" && confirm('Delete "' + item.title + '" and its registrations?')) {
        data.events = data.events.filter(function (x) { return x.id !== id; });
        data.rsvps = data.rsvps.filter(function (r) { return r.eventId !== id; });
        saveData(data);
        eventForm.reset();
        drawAll();
        toast("Event deleted.");
      }
      if (action === "list") {
        var people = joined(id);
        openDetail("<h2>" + esc(item.title) + ' — participants</h2><ul class="list">' + (people.map(function (p) {
          return "<li><b>" + esc(p.name) + '</b><span class="muted">' + esc(p.email) + "</span></li>";
        }).join("") || '<li class="muted">No registrations yet.</li>') + "</ul>" +
          (people.length ? '<p><button type="button" class="btn btn-sm" id="exportList">Export participants (CSV)</button></p>' : ""));
        if (people.length) $("#exportList").onclick = function () {
          downloadCsv("participants.csv", [["Name", "Student ID", "Email", "Phone"]].concat(people.map(function (p) {
            return [p.name, p.studentId, p.email, p.phone];
          })));
        };
      }
    });
    clearForm();
    drawAll();
  }

  /* ---------- Reports ---------- */
  if (page === "reports") {
    var list = [];
    var inRange = function (date) {
      return (!$("#from").value || date >= $("#from").value) && (!$("#to").value || date <= $("#to").value);
    };
    var drawReport = function () {
      // The dates filter alumni by registration date and events by event date
      list = byApproval("approved").filter(function (p) { return inRange(p.registered); });
      var events = data.events.filter(function (e) { return inRange(e.date); });
      var working = list.length - countStatus(list, "Unemployed");
      $("#generated").textContent = "Report generated on " + formatDate(today()) + " · Period: " +
        ($("#from").value ? formatDate($("#from").value) : "start") + " to " + ($("#to").value ? formatDate($("#to").value) : "today and later");
      $("#kpiTotal").textContent = list.length;
      $("#kpiRate").textContent = (list.length ? Math.round(working / list.length * 100) : 0) + "%";
      $("#kpiEvents").textContent = events.length;
      $("#kpiRsvp").textContent = events.reduce(function (sum, e) { return sum + joined(e.id).length; }, 0);
      $("#chart").innerHTML = yearChart(list);
      $("#employment").innerHTML = progressRow("Employed", countStatus(list, "Employed"), list.length) +
        progressRow("Self-employed", countStatus(list, "Self-employed"), list.length) +
        progressRow("Unemployed", countStatus(list, "Unemployed"), list.length);
      $("#departments").innerHTML = DEPARTMENTS.map(function (d) {
        return progressRow(d, list.filter(function (p) { return p.department === d; }).length, list.length);
      }).join("");
      $("#attendance").innerHTML = events.map(function (e) {
        return "<li><span>" + esc(e.title) + '<br><small class="muted">' + formatDate(e.date) + '</small></span><span class="badge">' +
          joined(e.id).length + " registered" + (e.capacity ? " of " + e.capacity : "") + "</span></li>";
      }).join("") || '<li class="muted">No events in this period.</li>';
    };
    watchFilters({}, drawReport);
    $("#printBtn").onclick = function () { window.print(); };
    $("#csvBtn").onclick = function () {
      downloadCsv("alumni-report.csv", [["Report generated", today()], ["Name", "Student ID", "Department", "Year", "Employment", "Company"]]
        .concat(list.map(function (p) { return [p.name, p.studentId, p.department, p.year, p.status, p.company]; })));
    };
    drawReport();
  }
})();
