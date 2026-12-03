/**
 * contact.js
 * Handles the contact form: client-side validation and API submission.
 */

export function initContactForm() {
  const form       = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn     = document.getElementById('submit-btn');
  const submitText    = document.getElementById('submit-text');
  const submitSpinner = document.getElementById('submit-spinner');
  const responseBox   = document.getElementById('form-response');

  // ── Client-side validation ───────────────────────────────
  const validators = {
    name: (v) => {
      if (!v || v.trim().length < 2) return 'Please enter your full name (at least 2 characters).';
      if (v.trim().length > 100)      return 'Name must be under 100 characters.';
      return null;
    },
    email: (v) => {
      if (!v || !v.trim()) return 'Email address is required.';
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(v.trim())) return 'Please enter a valid email address.';
      return null;
    },
    subject: (v) => {
      if (!v || v.trim().length < 3) return 'Please enter a subject (at least 3 characters).';
      if (v.trim().length > 150)      return 'Subject must be under 150 characters.';
      return null;
    },
    message: (v) => {
      if (!v || v.trim().length < 10) return 'Message must be at least 10 characters.';
      if (v.trim().length > 2000)     return 'Message must be under 2000 characters.';
      return null;
    },
  };

  const showFieldError = (fieldName, message) => {
    const errorEl = form.querySelector(`[data-for="${fieldName}"]`);
    const inputEl = form.querySelector(`#${fieldName}`);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
    if (inputEl) {
      inputEl.classList.add('border-red-400');
      inputEl.classList.remove('border-green-500');
    }
  };

  const clearFieldError = (fieldName) => {
    const errorEl = form.querySelector(`[data-for="${fieldName}"]`);
    const inputEl = form.querySelector(`#${fieldName}`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
    if (inputEl) {
      inputEl.classList.remove('border-red-400');
    }
  };

  const validateField = (fieldName, value) => {
    const validator = validators[fieldName];
    if (!validator) return true;
    const error = validator(value);
    if (error) {
      showFieldError(fieldName, error);
      return false;
    }
    clearFieldError(fieldName);
    return true;
  };

  // Real-time validation on blur
  Object.keys(validators).forEach((name) => {
    const input = form.querySelector(`#${name}`);
    if (input) {
      input.addEventListener('blur', () => validateField(name, input.value));
      input.addEventListener('input', () => {
        if (input.classList.contains('border-red-400')) {
          validateField(name, input.value);
        }
      });
    }
  });

  // ── Form submission ──────────────────────────────────────
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous response
    hideResponse();

    // Honeypot check
    const hp = form.querySelector('#hp-website');
    if (hp && hp.value) {
      // Bot detected — silently succeed to avoid revealing the trap
      showResponse('success', "Your message has been sent! I'll get back to you soon.");
      form.reset();
      return;
    }

    // Validate all fields
    const fields = ['name', 'email', 'subject', 'message'];
    let isValid = true;
    fields.forEach((name) => {
      const input = form.querySelector(`#${name}`);
      if (!validateField(name, input ? input.value : '')) {
        isValid = false;
      }
    });

    if (!isValid) return;

    // Build payload
    const data = {
      name:    form.name.value.trim(),
      email:   form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        showResponse('success', result.message || "Your message has been sent! I'll get back to you soon.");
        form.reset();
        fields.forEach(clearFieldError);
      } else {
        // Server returned validation errors
        if (result.errors && Array.isArray(result.errors)) {
          result.errors.forEach((err) => {
            if (err.path) showFieldError(err.path, err.msg);
          });
          showResponse('error', 'Please fix the errors above and try again.');
        } else {
          showResponse('error', result.message || 'Something went wrong. Please try again.');
        }
      }
    } catch (err) {
      console.error('Contact form error:', err);
      showResponse('error', 'Network error — please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  });

  // ── Helpers ──────────────────────────────────────────────
  function setLoading(loading) {
    submitBtn.disabled = loading;
    if (loading) {
      submitText.textContent = 'Sending…';
      submitSpinner.classList.remove('hidden');
    } else {
      submitText.textContent = 'Send Message';
      submitSpinner.classList.add('hidden');
    }
  }

  function showResponse(type, message) {
    responseBox.textContent = message;
    responseBox.classList.remove('hidden', 'bg-green-50', 'text-green-800', 'bg-red-50', 'text-red-800');
    if (type === 'success') {
      responseBox.classList.add('bg-green-50', 'text-green-800');
    } else {
      responseBox.classList.add('bg-red-50', 'text-red-800');
    }
    responseBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideResponse() {
    responseBox.classList.add('hidden');
    responseBox.textContent = '';
  }
}
