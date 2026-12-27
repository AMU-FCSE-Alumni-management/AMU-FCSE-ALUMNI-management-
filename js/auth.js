/* auth.js - login, register, logout and page protection.
   Demo only: real security must be done by the backend. */

var SESSION = "amuAlumniUser";

// Demo staff accounts
var STAFF = [
  { email: "admin@example.com", password: "Admin@123", role: "admin", name: "Administrator" },
  { email: "faculty@example.com", password: "Faculty@123", role: "faculty", name: "Faculty Representative" }
];

function currentUser() {
  return JSON.parse(sessionStorage.getItem(SESSION) || "null");
}
function logout() {
  sessionStorage.removeItem(SESSION);
  location.href = "../login.html";
}
// Sends the visitor to the login page if the role is not allowed
function requireRole(roles) {
  var user = currentUser();
  if (!user || roles.indexOf(user.role) === -1) {
    location.replace("../login.html");
    return null;
  }
  return user;
}

/* Show / hide password */
document.querySelectorAll("[data-toggle]").forEach(function (button) {
  button.addEventListener("click", function () {
    var input = document.getElementById(button.dataset.toggle);
    input.type = input.type === "password" ? "text" : "password";
    button.textContent = input.type === "password" ? "Show" : "Hide";
  });
});

/* Login page */
var loginForm = $("#loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var error = $("#loginError");
    error.textContent = "";
    if (!validateForm(loginForm)) { error.textContent = "Please enter your email and password."; return; }

    busy(loginForm.querySelector("[type=submit]"), "Signing in…", signIn);
  });

  function signIn() {
    var error = $("#loginError");
    var email = $("#email").value.trim().toLowerCase();
    var password = $("#password").value;
    var staff = STAFF.find(function (s) { return s.email === email && s.password === password; });
    var person = getData().alumni.find(function (p) { return p.email.toLowerCase() === email && p.password === password; });

    if (staff) {
      sessionStorage.setItem(SESSION, JSON.stringify({ role: staff.role, name: staff.name }));
      toast("Signed in.");
      location.href = "admin/dashboard.html";
    } else if (!person) {
      error.textContent = "Wrong email or password.";
    } else if (person.archived) {
      error.textContent = "This account has been deactivated. Contact the faculty office.";
    } else if (person.approval === "pending") {
      error.textContent = "Pending: your account is still waiting for admin approval.";
    } else if (person.approval === "rejected") {
      error.textContent = "Rejected: your registration was not approved." + (person.rejectReason ? " Reason: " + person.rejectReason : "");
    } else {
      sessionStorage.setItem(SESSION, JSON.stringify({ role: "alumni", id: person.id, name: person.name }));
      toast("Signed in.");
      location.href = "alumni/dashboard.html";
    }
  }

  // Demo buttons fill the form
  document.querySelectorAll("[data-demo]").forEach(function (button) {
    button.addEventListener("click", function () {
      var account = { admin: STAFF[0], faculty: STAFF[1], alumni: { email: "abel@example.com", password: "Alumni@123" } }[button.dataset.demo];
      $("#email").value = account.email;
      $("#password").value = account.password;
      loginForm.requestSubmit();
    });
  });
}

/* Puts the sample data back, useful before a presentation */
var resetButton = $("#resetData");
if (resetButton) {
  resetButton.addEventListener("click", function () {
    if (!confirm("Remove all your test changes and restore the sample data?")) return;
    localStorage.removeItem(STORE);
    toast("Sample data restored.");
  });
}

/* Register page */
var registerForm = $("#registerForm");
if (registerForm) {
  $("#department").insertAdjacentHTML("beforeend", options(DEPARTMENTS));
  $("#year").max = new Date().getFullYear() + 1;

  // Password strength and "do they match" messages
  $("#password").addEventListener("input", function () {
    var value = this.value;
    var score = [value.length >= 8, /[a-z]/.test(value) && /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)]
      .filter(Boolean).length;
    if (value.length < 8) score = Math.min(score, 1);
    $("#strength").dataset.score = value ? score : 0;
    $("#strengthText").textContent = !value ? "Use 8+ characters with letters, numbers and a symbol." :
      "Password strength: " + (score <= 1 ? "weak" : score <= 3 ? "medium" : "strong");
  });
  var checkMatch = function () {
    var wrong = $("#confirm").value && $("#confirm").value !== $("#password").value;
    $("#matchText").textContent = wrong ? "The two passwords do not match." : "";
  };
  $("#password").addEventListener("input", checkMatch);
  $("#confirm").addEventListener("input", checkMatch);

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var error = $("#registerError");
    error.textContent = "";
    if (!validateForm(registerForm)) { error.textContent = "Please fill the highlighted fields correctly."; return; }
    if ($("#password").value !== $("#confirm").value) { error.textContent = "The two passwords do not match."; return; }

    var data = getData();
    var email = $("#email").value.trim().toLowerCase();
    var studentId = $("#studentId").value.trim().toUpperCase();
    var exists = data.alumni.some(function (p) { return p.email.toLowerCase() === email || p.studentId.toUpperCase() === studentId; });
    if (exists) { error.textContent = "This email or student ID is already registered."; return; }

    busy(registerForm.querySelector("[type=submit]"), "Sending…", function () {
      var person = makePerson(newId(data.alumni), $("#name").value.trim(), studentId, $("#department").value,
        Number($("#year").value), "Unemployed", "", "", "", "pending", today());
      person.email = email;
      person.phone = $("#phone").value.trim();
      person.password = $("#password").value;
      data.alumni.push(person);
      logActivity(data, person.name + " registered and is waiting for approval");
      if (!saveData(data)) return;
      registerForm.classList.add("hidden");
      $("#pendingMessage").classList.remove("hidden");
      toast("Registration received.");
    });
  });
}

/* Forgot password page (screen design only, no email is sent) */
var forgotForm = $("#forgotForm");
if (forgotForm) {
  forgotForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var error = $("#forgotError");
    error.textContent = "";
    if (!validateForm(forgotForm)) { error.textContent = "Please enter a valid email address."; return; }
    busy(forgotForm.querySelector("[type=submit]"), "Sending…", function () {
      forgotForm.classList.add("hidden");
      $("#forgotDone").classList.remove("hidden");
    });
  });
}
