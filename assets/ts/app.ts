document.addEventListener('DOMContentLoaded', () => {
  console.log('boom');
  const form = document.querySelector('form') as HTMLFormElement | null;
  const userIdInput = form?.querySelector(
    'input[name="_id"]'
  ) as HTMLInputElement | null;

  form?.addEventListener('submit', (event) => {
    if (!form || !userIdInput) return;

    const userId = userIdInput.value.trim();

    if (!userId) {
      event.preventDefault();
      alert('User ID is required!');
      return;
    }

    form.action = `/api/users/${encodeURIComponent(userId)}/exercises`;
  });
});
