// ---------- 1. Mobile navigation ----------
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

menuToggle.addEventListener("click", function () {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after a link is clicked
siteNav.addEventListener("click", function () {
  siteNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", false);
});

// ---------- 2. Dish filter (DOM manipulation) ----------
const filterButtons = document.querySelectorAll(".filter");
const dishes = document.querySelectorAll(".dish");
const dishCount = document.getElementById("dishCount");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;
    let visible = 0;

    // Highlight only the clicked button
    filterButtons.forEach(function (other) {
      other.classList.toggle("active", other === button);
      other.setAttribute("aria-pressed", other === button);
    });

    // Show matching dishes and hide the rest
    dishes.forEach(function (dish) {
      const matches = chosen === "all" || dish.dataset.category === chosen;
      dish.classList.toggle("hidden", !matches);
      if (matches) {
        visible++;
      }
    });

    dishCount.textContent = "Showing " + visible + " dishes";
  });
});

// ---------- 3. Contact form validation ----------
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

// Shows the error text under a field, or clears it when text is empty
function setError(fieldId, text) {
  document.getElementById(fieldId + "Error").textContent = text;
  document.getElementById(fieldId).classList.toggle("invalid", text !== "");
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nameError = name.length < 3 ? "Enter your name (at least 3 letters)." : "";
  const emailError = emailPattern.test(email) ? "" : "Enter a valid email, like name@example.com.";
  const messageError = message.length < 10 ? "Write a message of at least 10 characters." : "";

  setError("name", nameError);
  setError("email", emailError);
  setError("message", messageError);

  if (nameError || emailError || messageError) {
    formSuccess.textContent = "";
    return;
  }

  // Demo only: there is no server, so nothing is actually sent
  formSuccess.textContent = "Thank you, " + name + ". Your form is valid (demo, not sent).";
  contactForm.reset();
});