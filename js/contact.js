/* ── Contact Actions (Email Copy) ── */
(function () {
  'use strict';

  const copyBtn = document.getElementById('copyEmailBtn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'COPIED';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.textContent = 'COPY';
        copyBtn.classList.remove('copied');
      }, 1800);
    } catch {
      window.location.href = 'mailto:' + email;
    }
  });
})();
