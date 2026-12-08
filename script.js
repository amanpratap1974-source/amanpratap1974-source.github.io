
var themeButton = document.getElementById("themeBtn");

themeButton.onclick = function () {
  document.body.classList.toggle("dark");
};
function filterNotices(category) {
  var notices = document.getElementsByClassName("notice");

  for (var i = 0; i < notices.length; i++) {
    if (category == "all" || notices[i].classList.contains(category)) {
      notices[i].style.display = "";
    } else {
      notices[i].style.display = "none";
    }
  }
}
function checkForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;
  var error = document.getElementById("error");

  if (name == "") {
    error.innerHTML = "Please enter your name.";
  } else if (email == "" || email.indexOf("@") == -1) {
    error.innerHTML = "Please enter a valid email.";
  } else if (message == "") {
    error.innerHTML = "Please enter a message.";
  } else {
    error.innerHTML = "";
    alert("Thank you, " + name + "! Your message has been sent.");
    document.getElementById("contactForm").reset();
  }
}
