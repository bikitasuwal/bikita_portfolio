// Contact form handling
const form = document.getElementById("form");
const error = document.getElementById("error");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.querySelector('input[type="text"]').value;
  const email = form.querySelector('input[type="email"]').value;
  const subject = form.querySelectorAll('input[type="text"]')[1].value;
  const message = form.querySelector('textarea').value;

  error.className = '';

  // Validation
  if (name.trim() === '') {
    error.textContent = "Please enter your name";
    error.className = 'error-msg';
  } 
  else if (!email.includes("@") || !email.includes(".")) {
    error.textContent = "Please enter a valid email address";
    error.className = 'error-msg';
  }
  else if (subject.trim() === '') {
    error.textContent = "Please enter a subject";
    error.className = 'error-msg';
  }
  else if (message.trim() === '') {
    error.textContent = "Please enter a message";
    error.className = 'error-msg';
  }
  else {
    error.textContent = "✓ Message sent successfully!";
    error.className = 'success-msg';
    form.reset();
    
    // Clear message after 3 seconds
    setTimeout(() => {
      error.textContent = '';
      error.className = '';
    }, 3000);
  }
});

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");

// Set dark mode as default
themeToggle.checked = true;

themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

// View/Download CV
const downloadBtn = document.getElementById("download-cv");

downloadBtn.addEventListener("click", () => {
  window.open('Bikitaw.pdf', '_blank');
});