import { site } from '../config.js';

export function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const missing = ['name', 'email', 'message'].filter((key) => !data[key]?.trim());

    for (const field of form.elements) {
      if (field.name) field.setAttribute('aria-invalid', String(missing.includes(field.name)));
    }
    if (missing.length) {
      status.textContent = `Fill in: ${missing.join(', ')}.`;
      return;
    }

    const subject = encodeURIComponent(`${data.interest || 'General'} enquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name} <${data.email}>`);
    status.textContent = 'Opening your email app to send the message.';
    location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  });
}
