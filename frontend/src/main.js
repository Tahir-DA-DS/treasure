// App start: styles, slow-server banner, offline support, router.
import './styles/main.css';
import { startRouter } from './router.js';

const banner = document.getElementById('banner');
addEventListener('api:slow', e => {
  banner.hidden = !e.detail;
  banner.textContent = 'Waking up the server… the first request after a quiet period can take up to a minute.';
});

if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('/sw.js');

// The school's settings come first: branding, marks and grades are needed by every screen.
import { loadSchool, BUILD_SCHOOL } from './school.js';

(async function start() {
  for (let tries = 0; ; tries++) {
    try {
      const school = await loadSchool();
      if (school.id !== BUILD_SCHOOL) {
        banner.textContent = `Warning: this website is built for "${BUILD_SCHOOL}" but the server is set to "${school.id}". Check SCHOOL and VITE_SCHOOL.`;
        banner.hidden = false;
      }
      return startRouter();
    } catch (e) {
      if (tries >= 3) { document.getElementById('app').textContent = e.message + ' Reload the page to try again.'; return; }
      await new Promise(r => setTimeout(r, 3000));
    }
  }
})();
