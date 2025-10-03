// ====================
// Show Today's Date on Dashboard
// ====================
document.addEventListener("DOMContentLoaded", () => {
    const dateElement = document.getElementById("date");
    if (dateElement) {
      const today = new Date();
      const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
      dateElement.textContent = today.toLocaleDateString("en-US", options);
    }
  });
  
  // ====================
  // Contact Form Validation
  // ====================
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
  
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
  
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
  
        if (!name || !email || !message) {
          alert("⚠️ Please fill in all required fields (Name, Email, Message).");
          return;
        }
  
        // Simple email check
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
          alert("⚠️ Please enter a valid email address.");
          return;
        }
  
        // If all is good
        alert("✅ Thank you, " + name + "! Your message has been sent.");
        form.reset();
      });
    }
  });
  
  // ====================
  // Sidebar Animation (small fade-in effect)
  // ====================
  document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".sidebar a");
    links.forEach((link, index) => {
      link.style.opacity = "0";
      setTimeout(() => {
        link.style.transition = "opacity 0.6s ease";
        link.style.opacity = "1";
      }, 200 * index);
    });
  });
  