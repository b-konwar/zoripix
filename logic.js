(() => {
  'use strict';

  const UP_URL = 'https://api.counterapi.dev/v2/zoripix-app/zoripix-app/up';

  function setupDownloadCounter() {
    const downloadBtn = document.getElementById('downloadBtn');
    if (!downloadBtn) {
      alert("downloadBtn পোৱা নগ'ল");
      return;
    }

    downloadBtn.addEventListener('click', () => {
      fetch(UP_URL, { method: 'GET', cache: 'no-store', keepalive: true })
        .then((r) => alert('Status: ' + r.status))
        .catch((e) => alert('Error: ' + e));
    });
  }

  function applyLayeredFavicon() {
    const link = document.getElementById('dynamicFavicon');
    if (!link) return;

    const loadImg = (src) => new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

    Promise.all([loadImg('icon_bg.webp'), loadImg('icon_fg.webp')])
      .then(([bgImg, fgImg]) => {
        const size = 64;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(bgImg, 0, 0, size, size);
        ctx.drawImage(fgImg, 0, 0, size, size);

        link.type = 'image/png';
        link.href = canvas.toDataURL('image/png');
      })
      .catch(console.warn);
  }

  function init() {
    setupDownloadCounter();
    applyLayeredFavicon();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
