// Button click interaction
document.getElementById("clickMe").addEventListener("click", function() {
  alert("Hello! Thanks for clicking 😊");
});

// Simple form submission handler
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Form submitted successfully!");
});
