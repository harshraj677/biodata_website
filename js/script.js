// Small JavaScript file for the resume website (plain JavaScript, no jQuery).

// 1. Show the current year in the footer.
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 2. Contact form: the browser checks the HTML validation rules first.
// When the form is valid, we only show a message on the page.
// No data is sent anywhere because this project has no backend.
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading
    document.getElementById("form-message").textContent =
      "Form validated successfully. This is a demo form, so the message is not sent to any server.";
    form.reset();
  });
}
