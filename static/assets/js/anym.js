(function() {
    var defaultTitle = 'Arctic 1.0';
    var defaultIcon = '/assets/img/doge2.jpg';
    var storedTitle = localStorage.getItem('tabTitle') || defaultTitle;
    var storedIcon = localStorage.getItem('tabIcon') || defaultIcon;
    var icon = document.querySelector('link[rel="icon"]');
    if (icon) {
      icon.setAttribute('href', storedIcon);
    }
    else {
      console.log('[❌] Tab Cloak');
    }
    document.title = storedTitle;
    // Clickoff Check
    var clickoff = localStorage.getItem('clickoffCloak');
    if (clickoff === 'enabled') {
      document.addEventListener("visibilitychange", function() {
        if (document.hidden) {
          document.title = "Google Docs";
          icon.setAttribute('href', '/assets/img/docs.webp');
        }
        else {
          document.title = storedTitle;
          icon.setAttribute('href', storedIcon);
        }
      });
    }
    // Panic Key
    var storedKey = localStorage.getItem('pkKey');
    if (storedKey) {
      document.addEventListener('keydown', function(event) {
        if (event.key === storedKey) {
          function redirect() {
            document.write(`<script>window.location.href = 'https://duckduckgo.com';</script>`);
          }
          setInterval(redirect, 200);
        }
      });
    }
    // Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }

    // Math Study Hub Students cover overlay — shows for 2 s on every page load
    function _showMathCover() {
      var o = document.createElement('div');
      o.id = 'mshs-cover';
      o.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:#f5f7fa;z-index:2147483647;font-family:Segoe UI,Arial,sans-serif;transition:opacity 0.4s ease;overflow:hidden';
      o.innerHTML =
        '<div style="background:#1a56db;color:#fff;padding:12px 24px;display:flex;align-items:center;gap:12px;box-shadow:0 2px 8px rgba(0,0,0,.12)">' +
          '<div style="background:#fff;color:#1a56db;width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:20px;flex-shrink:0">&#8721;</div>' +
          '<div><div style="font-weight:700;font-size:17px">Math Study Hub</div><div style="font-size:11px;opacity:.85;letter-spacing:1px">STUDENTS</div></div>' +
          '<nav style="margin-left:auto;display:flex;gap:24px;font-size:13px;font-weight:600;opacity:.9"><span>Dashboard</span><span>My Courses</span><span>Practice</span><span>Resources</span></nav>' +
        '</div>' +
        '<div style="padding:28px 32px;max-width:1100px;margin:0 auto">' +
          '<div style="font-size:21px;font-weight:700;color:#111;margin-bottom:4px">Welcome back! &#128075;</div>' +
          '<div style="color:#6b7280;margin-bottom:24px;font-size:13px">Continue where you left off &middot; Updated just now</div>' +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:20px">' +
            '<div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:20px">' +
              '<div style="font-size:11px;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Current Unit</div>' +
              '<div style="font-weight:700;color:#111;font-size:15px;margin-bottom:12px">Algebra II &mdash; Polynomials</div>' +
              '<div style="background:#e5e7eb;border-radius:999px;height:6px"><div style="background:#1a56db;width:62%;height:6px;border-radius:999px"></div></div>' +
              '<div style="font-size:11px;color:#9ca3af;margin-top:5px">62% complete &middot; 4 lessons left</div>' +
            '</div>' +
            '<div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:20px">' +
              '<div style="font-size:11px;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Next Assignment</div>' +
              '<div style="font-weight:700;color:#111;font-size:15px">Practice Set 4.3</div>' +
              '<div style="font-size:12px;color:#ef4444;font-weight:600;margin-top:8px">Due tomorrow</div>' +
              '<div style="font-size:12px;color:#9ca3af;margin-top:2px">15 problems &middot; est. 20 min</div>' +
            '</div>' +
            '<div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:20px">' +
              '<div style="font-size:11px;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Study Streak</div>' +
              '<div style="font-size:28px;font-weight:900;color:#111">&#128293; 7 days</div>' +
              '<div style="font-size:12px;color:#9ca3af;margin-top:4px">Personal best: 12 days</div>' +
            '</div>' +
          '</div>' +
          '<div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:20px">' +
            '<div style="font-size:13px;font-weight:700;color:#111;margin-bottom:14px">Recent Activity</div>' +
            '<div style="display:flex;flex-direction:column;gap:10px">' +
              '<div style="display:flex;gap:12px;align-items:center"><div style="width:36px;height:36px;background:#dbeafe;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px">&#128221;</div><div><div style="font-size:13px;font-weight:600;color:#111">Completed Quiz 3.7 &mdash; Quadratics</div><div style="font-size:11px;color:#9ca3af">Score: 88% &middot; 2 hours ago</div></div></div>' +
              '<div style="display:flex;gap:12px;align-items:center"><div style="width:36px;height:36px;background:#d1fae5;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px">&#128214;</div><div><div style="font-size:13px;font-weight:600;color:#111">Watched: Factoring Special Forms</div><div style="font-size:11px;color:#9ca3af">12 min video &middot; Yesterday</div></div></div>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(o);
      setTimeout(function () {
        o.style.opacity = '0';
        setTimeout(function () { o.parentNode && o.parentNode.removeChild(o); }, 400);
      }, 2000);
    }
    if (localStorage.getItem('mathCoverDisabled') !== 'true') {
      if (document.body) { _showMathCover(); }
      else { document.addEventListener('DOMContentLoaded', _showMathCover); }
    }
  })();
