// Plumber hiring questionnaire: posts the answers as JSON to the mwg-plumbers Worker (GHL + Slack).
(function () {
  var form = document.getElementById('plumber-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var btn = form.querySelector('button[type=submit]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
    if (data.company) return; // honeypot
    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint) { status.textContent = 'This form is not connected yet.'; return; }
    btn.disabled = true;
    status.textContent = 'Sending…';
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || 'Error'); }); })
      .then(function () {
        form.innerHTML = '<h2>Thanks, we got your answers.</h2><p>We’ll be in touch.</p>';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch(function (err) {
        btn.disabled = false;
        status.textContent = 'Something went wrong (' + err.message + '). Please try again.';
      });
  });
})();
