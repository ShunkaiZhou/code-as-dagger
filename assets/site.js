(() => {
  const copyButton = document.querySelector('#copy-citation');
  const citationCode = document.querySelector('#citation-code');
  const citationStatus = document.querySelector('#citation-status');
  if (copyButton && citationCode && citationStatus) {
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(citationCode.textContent.trim());
        citationStatus.textContent = 'BibTeX copied.';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(citationCode);
        selection.removeAllRanges();
        selection.addRange(range);
        citationStatus.textContent = 'Citation selected. Use your browser’s Copy command to copy it.';
      }
    });
  }

  const videoLink = document.querySelector('.resource-video');
  const videoDialog = document.querySelector('.video-dialog');
  const video = videoDialog?.querySelector('video');
  if (videoLink && video && typeof videoDialog.showModal === 'function') {
    videoLink.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!video.getAttribute('src')) video.src = videoLink.href;
      videoDialog.showModal();
      document.body.classList.add('dialog-open');
      // Native controls remain available if the browser requires another tap.
      video.play().catch(() => {});
    });
    videoDialog.querySelector('.dialog-close').addEventListener('click', () => videoDialog.close());
    videoDialog.addEventListener('click', event => {
      if (event.target !== videoDialog) return;
      const rect = videoDialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) videoDialog.close();
    });
    videoDialog.addEventListener('close', () => {
      video.pause();
      document.body.classList.remove('dialog-open');
      videoLink.focus({ preventScroll: true });
    });
  }

  const dialog = document.querySelector('.image-dialog');
  const preview = dialog.querySelector('.dialog-image');
  const scrollArea = dialog.querySelector('.dialog-scroll');
  let trigger;

  if (typeof dialog.showModal === 'function') {
    document.querySelectorAll('.figure-link').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        trigger = link;
        const source = link.querySelector('img');
        preview.src = link.href;
        preview.alt = source.alt;
        preview.width = source.naturalWidth;
        preview.height = source.naturalHeight;
        dialog.showModal();
        document.body.classList.add('dialog-open');
        scrollArea.scrollTo(0, 0);
      });
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      trigger?.focus({ preventScroll: true });
    });
  }

  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = [...document.querySelectorAll('main > section[id]')].reverse();
  let scheduled = false;
  const updateNavigation = () => {
    const active = sections.find(section => section.getBoundingClientRect().top <= 140);
    links.forEach(link => {
      if (active && link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateNavigation); }
  }, { passive: true });
  updateNavigation();
})();
