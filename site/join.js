// Fill these in to open sign-ups. While formId is empty, the form says that it is not connected.
const KIT = { formId: '' };

const form = document.getElementById('join'), msg = document.getElementById('msg');
const button = form.querySelector('button'), email = form.elements.email_address;
if (KIT.formId) form.action = `https://app.kit.com/forms/${KIT.formId}/subscriptions`;

const say = (text, bad) => { msg.className = bad ? 'bad' : ''; msg.textContent = text; };

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!email.value.trim() || !email.checkValidity()) {
    say('Enter a full email address, such as name@example.com.', true);
    email.focus();
    return;
  }
  if (form.elements.website.value) return; // Only bots fill in the hidden field.
  if (!KIT.formId) { say('Sign-ups are not open yet, so your address was not saved.', true); return; }

  button.disabled = true;
  say('Adding you…');
  try {
    const body = new FormData();
    body.append('email_address', email.value.trim());
    const res = await fetch(form.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
    const out = await res.json();
    if (out.status === 'quarantined' && /^https:\/\/([\w-]+\.)*(kit|convertkit)\.com\//.test(out.url)) {
      location.href = out.url; // Kit wants to check that this is a person.
      return;
    }
    if (!res.ok || out.status !== 'success') throw new Error('refused');
    form.classList.add('done');
    say('Nearly there. Open the email we just sent you and tap the link to confirm your place.');
  } catch {
    say('That didn’t go through. Check your connection and try again.', true);
  } finally {
    button.disabled = false;
  }
});
