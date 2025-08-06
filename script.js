function checkLogin(expectedPassword, question) {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const errorText = document.getElementById("loginError");

  if (user.toLowerCase() === expectedPassword && pass === expectedPassword) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("questionBox").style.display = "block";
    document.getElementById("questionText").textContent = question;
  } else {
    errorText.textContent = "Username atau password salah!";
  }
}

function goBackToLogin() {
  document.getElementById("questionBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("loginError").textContent = "";
}
