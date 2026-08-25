// Core UI functions
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.navlinks button[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('navlinks').classList.remove('open');
}
function toggleMobileNav() { document.getElementById('navlinks').classList.toggle('open'); }
function toggleAcc(btn) {
  const item = btn.closest('.acc-item');
  const wasOpen = item.classList.contains('open');
  item.closest('.accordion').querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}

// Handle contact form submission via EmailJS
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  if (!form) return showToast('Form not found.');
  
  // Check if emailjs is loaded
  if (typeof emailjs === 'undefined') {
    console.error('EmailJS SDK not loaded');
    showToast('Form not ready. Please try again in a moment.');
    return;
  }
  
  emailjs.sendForm(window.EMAILJS && window.EMAILJS.SERVICE_ID ? window.EMAILJS.SERVICE_ID : 'service_m1rfh0a', window.EMAILJS && window.EMAILJS.TEMPLATE_ID ? window.EMAILJS.TEMPLATE_ID : 'template_egk02mv', form)
    .then(function() {
      showToast("Message sent! We'll be in touch within one business day.");
      form.reset();
    }, function(error) {
      console.error('EmailJS error', error);
      showToast('Oops — message failed. Please email contact@haptic.io');
    });
}

document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', submitForm);
});