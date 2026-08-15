// landing_page/script.js

function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    navLinks.classList.toggle('active');
  }
}

function prepareWhatsAppMessage(form) {
  // Build a WhatsApp message from form fields
  const params = new URLSearchParams();
  const entries = [];
  for (const element of form.elements) {
    if (!element.name || element.type === 'submit' || element.type === 'checkbox' && !element.checked) continue;
    const name = encodeURIComponent(element.name);
    const value = encodeURIComponent(element.value);
    entries.push(`${name}: ${value}`);
  }
  const message = entries.join('\n');
  const url = `https://wa.me/5587999160324?text=${encodeURIComponent(message)}`;
  // Open WhatsApp in a new tab
  window.open(url, '_blank');
  return false; // Prevent default form submission
}

// Optional: close the mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
    }
  });
});
