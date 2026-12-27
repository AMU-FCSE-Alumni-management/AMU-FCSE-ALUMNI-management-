/* alumni.js - sidebar and all pages inside the alumni/ folder */
(function () {
  var user = requireRole(["alumni"]);
  if (!user) return;

  var page = document.body.dataset.page;
  var data = getData();
  var me = data.alumni.find(function (p) { return p.id === user.id; });
  if (!me || me.approval !== "approved" || me.archived) { logout(); return; }

  buildLayout();
  // "My Account" is its own view of the profile page
  window.addEventListener("hashchange", function () { buildLayout(); window.scrollTo(0, 0); });

  /* ---------- Sidebar and top bar ---------- */
  function buildLayout() {
    var menu = [
      ["dashboard", "home", "Dashboard"], ["profile", "user", "My Profile"], ["directory", "users", "Alumni Directory"],
      ["announcements", "news", "Announcements"], ["events", "calendar", "Events"]
    ];
    var account = page === "profile" && location.hash === "#account";
    var current = account ? "account" : page;
    document.body.classList.toggle("account-view", account);
    $(".topbar h1").textContent = account ? "My Account" : document.title.split(" · ")[0];
    $("#sidebar").innerHTML =
      '<a class="brand" href="dashboard.html"><img src="../images/amu-logo.png" alt=""><span>AMU FCSE<small>Alumni Portal</small></span></a><nav>' +
      menu.map(function (m) {
        return '<a class="link' + (m[0] === current ? " active" : "") + '" href="' + m[0] + '.html">' + icon(m[1]) + m[2] + "</a>";
      }).join("") +
      '<a class="link' + (account ? " active" : "") + '" href="profile.html#account">' + icon("settings") + 'My Account</a></nav><button class="link" id="logoutBtn">' + icon("logout") + "Logout</button>";

    $("#userBox").innerHTML = "<div><b>" + esc(me.name) + '</b><br><small class="muted">Alumni</small></div>' + avatar(me.name, "", me.photo);
    $("#sideToggle").innerHTML = icon("menu");
    $("#logoutBtn").onclick = logout;
    decoratePage(current, false, me.name, "Alumni");
    mobileTabs();
    $("#sideToggle").onclick = function (e) { e.stopPropagation(); $("#sidebar").classList.toggle("open"); };
    document.addEventListener("click", function (e) {
      if (!$("#sidebar").contains(e.target)) $("#sidebar").classList.remove("open");
    });
  }

  function myRsvps() {
    return data.rsvps.filter(function (r) { return r.alumniId === me.id; });
  }
  function isJoined(eventId) {
    return myRsvps().some(function (r) { return r.eventId === eventId; });
  }
  function joinedCount(eventId) {
    return data.rsvps.filter(function (r) { return r.eventId === eventId; }).length;
  }
  // The list of details still missing from the profile
  function profileInfo() {
    var fields = [["name", "name"], ["email", "email"], ["phone", "phone"], ["city", "city"], ["country", "country"],
      ["photo", "profile picture"], ["bio", "biography"]];
    if (me.status !== "Unemployed") fields.push(["job", "job title"], ["company", "company"]);
    var missing = fields.filter(function (f) { return !me[f[0]]; }).map(function (f) { return f[1]; });
    return { percent: Math.round((fields.length - missing.length) / fields.length * 100), missing: missing };
  }
  function openDetail(html) {
    $("#detail").innerHTML = html;
    $("#viewBox").showModal();
  }
  if ($("#closeView")) $("#closeView").onclick = function () { $("#viewBox").close(); };

  /* ---------- Dashboard ---------- */
  if (page === "dashboard") {
    var approved = data.alumni.filter(function (p) { return p.approval === "approved" && !p.archived; });
    var info = profileInfo();
    var events = upcomingEvents(data);
    $("#welcomeName").textContent = me.name.split(" ")[0];
    $("#kpiProfile").textContent = info.percent + "%";
    $("#profileBar").style.width = info.percent + "%";
    $("#kpiEvents").textContent = events.length;
    $("#kpiNews").textContent = newestNews(data).length;
    $("#kpiRsvp").textContent = myRsvps().length;
    if (info.missing.length) {
      $("#missingBox").classList.remove("hidden");
      $("#missingBox").innerHTML = "<b>Complete your profile.</b> Still missing: " + esc(info.missing.join(", ")) + '. <a href="profile.html">Add it now</a>';
    }
    $("#chart").innerHTML = yearChart(approved);
    $("#donut").innerHTML = statusBars(approved);
    $("#latestNews").innerHTML = newestNews(data).slice(0, 4).map(function (a) {
      return "<li><span>" + esc(a.title) + '</span><small class="muted">' + formatDate(a.date) + "</small></li>";
    }).join("") || '<li class="muted">No announcements yet.</li>';
    $("#myEvents").innerHTML = events.map(function (e) {
      return "<li><span>" + esc(e.title) + '<br><small class="muted">' + formatDate(e.date) + "</small></span>" +
        (isJoined(e.id) ? '<span class="badge green">Registered</span>' : '<a class="badge orange" href="events.html">Not registered</a>') + "</li>";
    }).join("") || '<li class="muted">No upcoming events.</li>';
  }

  /* ---------- Profile and account ---------- */
  if (page === "profile") {
    var form = $("#profileForm");
    var fields = ["name", "studentId", "email", "phone", "city", "country", "bio", "department", "year", "status", "job", "company", "linkedin", "website"];
    var photo = me.photo;
    $("#department").innerHTML = options(DEPARTMENTS);
    $("#status").innerHTML = options(JOB_STATUS);
    $("#year").max = new Date().getFullYear() + 1;

    var fillForm = function () {
      fields.forEach(function (f) { $("#" + f).value = me[f] || ""; });
      $("#showContact").checked = me.privacy === "alumni";
      $("#photo").value = "";
      photo = me.photo;
      form.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
    };
    var showHeader = function () {
      var info = profileInfo();
      $("#bigAvatar").outerHTML = avatar(me.name, "big", me.photo).replace("<span ", '<span id="bigAvatar" ');
      $("#headName").textContent = me.name;
      $("#headInfo").textContent = me.department + " · Class of " + me.year;
      $("#completeBar").style.width = info.percent + "%";
      $("#completeText").textContent = "Profile " + info.percent + "% complete" + (info.missing.length ? " · missing: " + info.missing.join(", ") : "");
    };
    fillForm();
    showHeader();

    $("#photo").onchange = function () {
      readImage(this.files[0], 240, function (result) { photo = result; toast("Picture ready. Press Save changes."); });
    };
    $("#removePhoto").onclick = function () { photo = ""; $("#photo").value = ""; toast("Picture will be removed when you save."); };
    $("#cancelChanges").onclick = function () { fillForm(); toast("Changes cancelled."); };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateForm(form)) { toast("Please fix the highlighted fields."); return; }
      var email = $("#email").value.trim().toLowerCase();
      var taken = data.alumni.some(function (p) { return p.id !== me.id && p.email.toLowerCase() === email; });
      if (taken) { toast("Another account already uses this email."); return; }

      busy(form.querySelector("[type=submit]"), "Saving…", function () {
        fields.forEach(function (f) { me[f] = $("#" + f).value.trim(); });
        me.year = Number(me.year);
        me.privacy = $("#showContact").checked ? "alumni" : "private";
        me.photo = photo;
        if (!saveData(data)) return;
        user.name = me.name;
        sessionStorage.setItem(SESSION, JSON.stringify(user));
        showHeader();
        buildLayout();
        toast("Profile saved successfully.");
      });
    });

    var passwordForm = $("#passwordForm");
    passwordForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateForm(passwordForm)) { toast("New password needs at least 8 characters."); return; }
      if ($("#oldPassword").value !== me.password) { toast("Current password is not correct."); return; }
      me.password = $("#newPassword").value;
      saveData(data);
      passwordForm.reset();
      toast("Password changed.");
    });
  }

  /* ---------- Directory ---------- */
  if (page === "directory") {
    var people = data.alumni.filter(function (p) { return p.approval === "approved" && !p.archived; });
    var state = { page: 1 };
    var unique = function (key) {
      return people.map(function (p) { return p[key]; })
        .filter(function (v, i, all) { return v && all.indexOf(v) === i; }).sort();
    };
    $("#fYear").insertAdjacentHTML("beforeend", options(unique("year")));
    $("#fDepartment").insertAdjacentHTML("beforeend", options(DEPARTMENTS));
    $("#fStatus").insertAdjacentHTML("beforeend", options(JOB_STATUS));
    $("#fCompany").insertAdjacentHTML("beforeend", options(unique("company")));

    var draw = function () {
      var search = $("#search").value.trim().toLowerCase();
      var found = people.filter(function (p) {
        return [p.name, p.studentId, p.company, p.job].join(" ").toLowerCase().indexOf(search) !== -1 &&
          (!$("#fYear").value || String(p.year) === $("#fYear").value) &&
          (!$("#fDepartment").value || p.department === $("#fDepartment").value) &&
          (!$("#fStatus").value || p.status === $("#fStatus").value) &&
          (!$("#fCompany").value || p.company === $("#fCompany").value);
      });
      $("#count").textContent = found.length + " alumni found";
      var rows = paginate(found, state, 9, $("#pager"), draw);
      var nothing = 'No alumni match your search. Try "Clear filters".';
      $("#rows").innerHTML = rows.map(function (p) {
        return "<tr><td>" + personCell(p) + "</td><td>" + esc(p.studentId) + "</td><td>" + esc(p.department) +
          "</td><td>" + esc(p.year) + "</td><td>" + statusBadge(p.status) +
          '</td><td><button class="btn btn-light btn-sm" data-view="' + p.id + '">View</button></td></tr>';
      }).join("") || '<tr><td colspan="6" class="empty">' + nothing + "</td></tr>";
      $("#cards").innerHTML = rows.map(function (p) {
        return '<article class="card person-card">' + avatar(p.name, "big", p.photo) + "<h3>" + esc(p.name) + "</h3>" +
          '<p class="muted">' + esc(p.job || "Open to opportunities") + "</p>" + statusBadge(p.status) +
          "<small>" + esc(p.department) + " · Class of " + esc(p.year) + "</small>" +
          '<button class="btn btn-light btn-sm" data-view="' + p.id + '">View profile</button></article>';
      }).join("") || '<p class="muted">' + nothing + "</p>";
    };
    document.querySelectorAll("[data-mode]").forEach(function (button) {
      button.addEventListener("click", function () {
        var table = button.dataset.mode === "table";
        $("#tableBox").classList.toggle("hidden", !table);
        $("#cards").classList.toggle("hidden", table);
        document.querySelectorAll("[data-mode]").forEach(function (b) { b.classList.toggle("on", b === button); });
      });
    });
    watchFilters(state, draw);
    draw();

    var openProfile = function (e) {
      var id = Number(e.target.dataset.view);
      if (!id) return;
      var p = people.find(function (x) { return x.id === id; });
      // Contacts are shown only if the person allowed it (or it is your own record)
      openDetail(personDetail(p, p.privacy === "alumni" || p.id === me.id));
    };
    $("#rows").addEventListener("click", openProfile);
    $("#cards").addEventListener("click", openProfile);
  }

  /* ---------- Announcements ---------- */
  if (page === "announcements") {
    var more = function (a) { return '<button class="btn btn-light btn-sm" data-read="' + a.id + '">Read more</button>'; };
    var drawNews = function () {
      var search = $("#search").value.trim().toLowerCase();
      var type = $("#fCategory").value;
      var list = newestNews(data).filter(function (a) {
        return (a.title + " " + a.body).toLowerCase().indexOf(search) !== -1 && (!type || a.category === type);
      });
      var pinned = list.filter(function (a) { return a.pinned; });
      $("#featured").innerHTML = pinned.map(function (a) { return announcementCard(a, more(a)); }).join("");
      $("#newsList").innerHTML = list.filter(function (a) { return !a.pinned; }).map(function (a) { return announcementCard(a, more(a)); }).join("") ||
        (pinned.length ? "" : '<p class="muted">No announcements found.</p>');
    };
    $("#fCategory").insertAdjacentHTML("beforeend", options(NEWS_TYPES));
    watchFilters({}, drawNews);
    [$("#featured"), $("#newsList")].forEach(function (box) {
      box.addEventListener("click", function (e) {
        var id = Number(e.target.dataset.read);
        var a = data.announcements.find(function (x) { return x.id === id; });
        if (a) openDetail(newsImage(a) + '<span class="badge orange">' + esc(a.category) + "</span><h2>" + esc(a.title) +
          '</h2><p class="muted">Published ' + formatDate(a.date) + '</p><p class="long-text">' + esc(a.body) + "</p>");
      });
    });
    drawNews();
  }

  /* ---------- Events and RSVP ---------- */
  if (page === "events") {
    var tab = "upcoming";
    var month = new Date((upcomingEvents(data)[0] || { date: today() }).date + "T00:00:00");

    var rsvpArea = function (e) {
      var joined = isJoined(e.id);
      var full = e.capacity && joinedCount(e.id) >= e.capacity;
      var button;
      if (e.date < today()) button = '<span class="badge">' + (joined ? "Finished · you were registered" : "Event finished") + "</span>";
      else if (joined) button = '<span class="badge green">✓ You are registered</span> <button class="btn btn-light btn-sm" data-rsvp="' + e.id + '">Cancel</button>';
      else if (e.deadline && e.deadline < today()) button = '<span class="badge orange">Registration closed</span>';
      else if (full) button = '<span class="badge orange">Event is full</span>';
      else button = '<button class="btn btn-sm" data-rsvp="' + e.id + '">Register</button>';
      var count = e.showCount ? '<small class="muted">' + joinedCount(e.id) + " registered" + (e.capacity ? " of " + e.capacity : "") + "</small>" : "";
      return '<p class="rsvp">' + button + ' <button class="btn btn-light btn-sm" data-info="' + e.id + '">Details</button></p>' + count;
    };
    var cardFor = function (e) { return eventCard(e, '<p><span class="badge orange">' + esc(e.category) + "</span></p>" + rsvpArea(e)); };

    var drawCalendar = function () {
      var year = month.getFullYear(), m = month.getMonth();
      var cells = "Sun Mon Tue Wed Thu Fri Sat".split(" ").map(function (d) { return "<b>" + d + "</b>"; }).join("");
      for (var i = 0; i < new Date(year, m, 1).getDay(); i++) cells += "<span></span>";
      for (var day = 1; day <= new Date(year, m + 1, 0).getDate(); day++) {
        var iso = year + "-" + String(m + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
        cells += "<span>" + day + data.events.filter(function (e) { return e.date === iso; }).map(function (e) {
          return '<button type="button" data-info="' + e.id + '" title="' + esc(e.title) + '">' + esc(e.title) + "</button>";
        }).join("") + "</span>";
      }
      $("#calendar").innerHTML = '<div class="view-bar"><button type="button" class="btn btn-light btn-sm" data-month="-1">Previous</button><h2>' +
        month.toLocaleString("en-GB", { month: "long", year: "numeric" }) +
        '</h2><button type="button" class="btn btn-light btn-sm" data-month="1">Next</button></div><div class="calendar">' + cells + "</div>";
    };
    var drawEvents = function () {
      var list = tab === "past"
        ? data.events.filter(function (e) { return e.date < today(); }).sort(function (a, b) { return b.date.localeCompare(a.date); })
        : upcomingEvents(data);
      $("#eventList").classList.toggle("hidden", tab === "calendar");
      $("#calendar").classList.toggle("hidden", tab !== "calendar");
      $("#eventList").innerHTML = list.map(cardFor).join("") || '<p class="muted">No ' + tab + " events.</p>";
      if (tab === "calendar") drawCalendar();
    };
    document.querySelectorAll("[data-tab]").forEach(function (button) {
      button.addEventListener("click", function () {
        tab = button.dataset.tab;
        document.querySelectorAll("[data-tab]").forEach(function (b) { b.classList.toggle("on", b === button); });
        drawEvents();
      });
    });
    document.querySelector(".main").addEventListener("click", function (ev) {
      var set = ev.target.dataset;
      if (set.month) { month = new Date(month.getFullYear(), month.getMonth() + Number(set.month), 1); drawCalendar(); }
      var id = Number(set.rsvp || set.info);
      if (!id) return;
      var event = data.events.find(function (e) { return e.id === id; });
      if (set.info) {
        openDetail(eventCard(event, "<p><b>Category:</b> " + esc(event.category) + "<br><b>Register before:</b> " + formatDate(event.deadline || event.date) + "</p>"));
        return;
      }
      var index = data.rsvps.findIndex(function (r) { return r.eventId === id && r.alumniId === me.id; });
      if (index !== -1 && !confirm("Cancel your registration for " + event.title + "?")) return;
      if (index === -1) data.rsvps.push({ eventId: id, alumniId: me.id });
      else data.rsvps.splice(index, 1);
      logActivity(data, me.name + (index === -1 ? " registered for " : " cancelled registration for ") + event.title);
      saveData(data);
      drawEvents();
      toast(index === -1 ? "You are registered for " + event.title + "." : "Registration cancelled.");
    });
    drawEvents();
  }
})();
