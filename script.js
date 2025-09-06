const form = document.getElementById('requestForm');
const statusEl = document.getElementById('formStatus');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = 'Sending...';
    const data = new FormData(form);
    const endpoint = form.getAttribute('action');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Accept': 'application/json' }, body: data });
      if (res.ok) {
        statusEl.textContent = 'Thanks! Our office will text you shortly.';
        form.reset();
      } else {
        statusEl.textContent = 'Could not send. Please call (312) 625-7170.';
      }
    } catch (err) {
      statusEl.textContent = 'Network error. Please call (312) 625-7170.';
    }
  });
}
