// navigation bar
var menuToggle = document.getElementById("menuToggle");
var menu = document.getElementById("menu");

if (menuToggle && menu) {
  function setMenuOpen(isOpen) {
    menu.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    var menuIcon = menuToggle.querySelector("i");

    if (menuIcon) {
      menuIcon.classList.toggle("ti-menu-2", !isOpen);
      menuIcon.classList.toggle("ti-x", isOpen);
    }
  }

  menuToggle.addEventListener("click", function () {
    setMenuOpen(!menu.classList.contains("open"));
  });

  var menuLinks = menu.querySelectorAll("a");

  for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
      setMenuOpen(false);
    });
  }
}

// doctor search
var searchForm = document.getElementById("searchForm");
var searchDate = document.getElementById("searchDate");

if (searchDate) {
  searchDate.min = new Date().toISOString().split("T")[0];
}

if (searchForm && searchDate) {
  searchForm.addEventListener("submit", function (event) {
    var name = document.getElementById("searchName");
    var specialty = document.getElementById("searchSpecialty");
    var nameValue = name ? name.value.trim() : "";
    var specialtyValue = specialty ? specialty.value : "";

    if (nameValue === "" && specialtyValue === "" && searchDate.value === "") {
      event.preventDefault();
      alert("Enter a doctor name, choose a specialty, or pick a date.");
    }
  });
}

// login and registration
var loginForm = document.getElementById("loginForm");
var registerForm = document.getElementById("registerForm");
var loginTab = document.getElementById("loginTab");
var registerTab = document.getElementById("registerTab");
var goRegister = document.getElementById("goRegister");
var goLogin = document.getElementById("goLogin");
var message = document.getElementById("message");

function showMessage(text, type) {
  if (!message) {
    return;
  }

  message.textContent = text;
  message.className = "message " + type;
}

function clearMessage() {
  if (message) {
    message.textContent = "";
    message.className = "message";
  }
}

function showLogin() {
  if (!loginForm || !registerForm) {
    return;
  }

  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  clearMessage();
}

function showRegister() {
  if (!loginForm || !registerForm) {
    return;
  }

  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  clearMessage();
}

if (loginTab) {
  loginTab.addEventListener("click", showLogin);
}

if (registerTab) {
  registerTab.addEventListener("click", showRegister);
}

if (goRegister) {
  goRegister.addEventListener("click", function (event) {
    event.preventDefault();
    showRegister();
  });
}

if (goLogin) {
  goLogin.addEventListener("click", function (event) {
    event.preventDefault();
    showLogin();
  });
}

document.querySelectorAll(".eye").forEach(function (button) {
  button.addEventListener("click", function () {
    var target = document.getElementById(button.dataset.target);

    if (!target) {
      return;
    }

    var isPassword = target.type === "password";
    target.type = isPassword ? "text" : "password";
    button.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  });
});

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("loginEmail");
    var password = document.getElementById("loginPassword");

    if (!email.value.trim() || !password.value) {
      showMessage("Please enter your email and password.", "error");
      return;
    }

    showMessage("Login details are ready to be submitted.", "success");
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("regName");
    var email = document.getElementById("regEmail");
    var phone = document.getElementById("regPhone");
    var password = document.getElementById("regPassword");
    var confirm = document.getElementById("regConfirm");

    if (!name.value.trim() || !email.value.trim() || !phone.value.trim()) {
      showMessage("Please complete all required registration fields.", "error");
      return;
    }

    if (password.value.length < 6) {
      showMessage("Password must be at least 6 characters.", "error");
      return;
    }

    if (password.value !== confirm.value) {
      showMessage("Passwords do not match.", "error");
      return;
    }

    showMessage("Registration details are ready to be submitted.", "success");
  });
}



