// Newsletter Form Handler
// Handles every form[data-newsletter-form] on the site: posts {email, website} to /api/newsletter
// (the Worker in worker/index.js, which adds the address to Mailchimp with double opt-in).
// "website" is a honeypot field that real visitors never see or fill.

(function () {
  var forms = document.querySelectorAll('form[data-newsletter-form]');

  forms.forEach(function (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      var emailInput = form.querySelector('input[type="email"]');
      var trap = form.querySelector('input[name="website"]');
      var submitButton = form.querySelector('button[type="submit"]');
      var status = form.parentElement && form.parentElement.querySelector('[data-newsletter-status]');
      var email = emailInput.value.trim();
      var trapValue = trap ? trap.value : '';

      if (!email) return;

      submitButton.disabled = true;
      var originalButtonText = submitButton.textContent;
      submitButton.textContent = 'Subscribing...';

      try {
        var response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, website: trapValue })
        });

        var data = null;
        try { data = await response.json(); } catch (err) { data = null; }

        if (data && data.success) {
          emailInput.value = '';
          submitButton.textContent = 'Subscribed';
          submitButton.classList.add('is-done');

          // GA4 key event: real signups only. Fires only for non-bot sessions
          // (window.syTrack is undefined when analytics.js short-circuits a bot)
          // and never when the honeypot was filled.
          if (window.syTrack && !trapValue) {
            window.syTrack('newsletter_signup', { location: window.location.pathname });
          }

          var message = data.message || 'Check your inbox to confirm your subscription.';
          setStatus(status, message, 'success');
          showNotification(message, 'success');

          setTimeout(function () {
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
            submitButton.classList.remove('is-done');
          }, 3000);
        } else {
          throw new Error((data && data.error) || 'Something went wrong. Please try again.');
        }
      } catch (error) {
        var text = error && error.message && !/JSON|fetch|network/i.test(error.message)
          ? error.message
          : 'Something went wrong. Please try again.';
        setStatus(status, text, 'error');
        showNotification(text, 'error');
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
      }
    });
  });

  function setStatus(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.setAttribute('data-state', type);
  }

  // Toast notification (styled by .sy-toast in src/styles/global.css)
  function showNotification(message, type) {
    var notification = document.createElement('div');
    notification.className = 'sy-toast sy-toast--' + (type === 'success' ? 'success' : type === 'error' ? 'error' : 'info');
    notification.setAttribute('role', type === 'error' ? 'alert' : 'status');
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(function () {
      notification.classList.add('is-leaving');
      setTimeout(function () { notification.remove(); }, 300);
    }, 4000);
  }
})();
