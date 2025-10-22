// Client-side form handling for the Appliance Warehouse repair request (front-end only)
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('repairForm');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');
    const modalConfirm = document.getElementById('modalConfirm');

    function serializeForm(f) {
        const data = {};
        new FormData(f).forEach((v, k) => { data[k] = v });
        return data;
    }

    function validate(f) {
        // simple HTML5-driven validation; return boolean
        return f.checkValidity();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validate(form)) {
            // let browser show native messages
            form.reportValidity();
            return;
        }

        const data = serializeForm(form);
        // build a friendly confirmation summary
        modalBody.innerHTML = `
      <p><strong>Name:</strong> ${escapeHtml(data.name || '')}</p>
      <p><strong>Contact:</strong> ${escapeHtml(data.email || '')} • ${escapeHtml(data.phone || '')} (${escapeHtml(data.contactMethod || '')})</p>
      <p><strong>Address:</strong> ${escapeHtml(data.address || '')}, ${escapeHtml(data.city || '')} ${escapeHtml(data.state || '')} ${escapeHtml(data.zip || '')}</p>
      <hr />
      <p><strong>Appliance:</strong> ${escapeHtml(data.applianceType || '')} — ${escapeHtml(data.brand || '')} ${escapeHtml(data.model || '')}</p>
      <p><strong>Problem:</strong> ${escapeHtml(data.problem || '')}</p>
      <p><strong>Preferred:</strong> ${escapeHtml(data.date || '')} — ${escapeHtml(data.time || '')}</p>
      <p class="muted"><small>We'll contact you to confirm the appointment. This is a front-end mock — no request is sent.</small></p>
    `;

        showModal();
    });

    modalClose.addEventListener('click', hideModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });

    modalConfirm.addEventListener('click', () => {
        // Simulate confirmation — show a success message then reset
        modalBody.innerHTML = '<p>Thank you — your request has been received. A service coordinator will contact you shortly to confirm the appointment.</p>';
        setTimeout(() => {
            hideModal();
            form.reset();
        }, 1600);
    });

    function showModal() { modal.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
    function hideModal() { modal.classList.add('hidden'); document.body.style.overflow = ''; }

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, (s) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[s]));
    }
});
