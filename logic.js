(() => {
  'use strict';

  const WORKSPACE = 'zoripix-app';
  const COUNTER_SLUG = 'zoripix-app';
  const API_KEY = 'ut_o4vpSKEL01eofZMGnzuxue2iN6rNpe8ChRaf0NdC';

  const UP_URL = `https://api.counterapi.dev/v2/${encodeURIComponent(WORKSPACE)}/${encodeURIComponent(COUNTER_SLUG)}/up`;

  const downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      try {
        if (sessionStorage.getItem('zoripix_dl_v2_sent')) return;
        sessionStorage.setItem('zoripix_dl_v2_sent', '1');
      } catch (_) {}

      const headers = {};
      if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;

      try {
        fetch(UP_URL, { method: 'GET', headers, keepalive: true }).catch(() => {});
      } catch (_) {}
    });
  }

  // icon_bg.webp + icon_fg.webp মার্জ করে favicon তৈরি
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

        const dataUrl = canvas.toDataURL('image/png');
        if (dataUrl && dataUrl.startsWith('data:image/png')) {
          link.href = dataUrl;
        }
      })
      .catch(() => {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyLayeredFavicon, { once: true });
  } else {
    applyLayeredFavicon();
  }
})();
                 
