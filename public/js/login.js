const form = $('#login-form');
const errorBox = $('#login-error');
const submitButton = form.querySelector('button[type="submit"]');
const passwordInput = form.elements.password;
const passwordToggle = form.querySelector('.password-toggle');

passwordToggle.addEventListener('click', () => {
  const visible = passwordInput.type === 'text';
  passwordInput.type = visible ? 'password' : 'text';
  passwordToggle.textContent = visible ? 'إظهار' : 'إخفاء';
  passwordToggle.setAttribute('aria-label', visible ? 'إظهار كلمة المرور' : 'إخفاء كلمة المرور');
  passwordToggle.setAttribute('aria-pressed', String(!visible));
  passwordInput.focus();
});

for (const account of form.parentElement.querySelectorAll('[data-username]')) {
  account.addEventListener('click', () => {
    form.elements.username.value = account.dataset.username;
    passwordInput.value = account.dataset.password;
    passwordInput.type = 'text';
    passwordToggle.textContent = 'إخفاء';
    passwordToggle.setAttribute('aria-label', 'إخفاء كلمة المرور');
    passwordToggle.setAttribute('aria-pressed', 'true');
    form.elements.username.focus();
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  errorBox.textContent = '';
  setBusy(submitButton, true, 'بيدخل…');

  try {
    const { user } = await api('/api/login', {
      method: 'POST',
      body: {
        username: form.elements.username.value,
        password: form.elements.password.value,
      },
    });

    // الكاش القديم بتاع أي مستخدم تاني ميبقاش موجود
    Cache.clear();
    Cache.write('me', { user });

    window.location.href = user.role === 'admin' ? '/admin' : '/dashboard';
  } catch (error) {
    errorBox.textContent = error.message;
    setBusy(submitButton, false, 'دخول');
    form.elements.password.select();
  }
});
