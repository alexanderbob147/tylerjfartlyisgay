(function () {
  var COLOR_MAGIC_ORIGIN = 'https://colormagic.app';
  var HEALTH_URL = COLOR_MAGIC_ORIGIN + '/api/health';
  var VIEW_URL = COLOR_MAGIC_ORIGIN + '/color-theory?cmx=';
  var DEBUG_PREFIX = '[ColorMagicView]';

  function debug() {
    try {
      console.log.apply(console, [DEBUG_PREFIX].concat(Array.prototype.slice.call(arguments)));
    } catch (_) {}
  }

  function hasColorMagicParent() {
    if (window.top === window.self) {
      debug('top-level page detected');
      return false;
    }

    try {
      var ancestors = window.location.ancestorOrigins;
      debug('ancestorOrigins:', ancestors ? Array.prototype.slice.call(ancestors) : ancestors);
      if (ancestors && ancestors.length) {
        for (var i = 0; i < ancestors.length; i++)
          if (ancestors[i] === COLOR_MAGIC_ORIGIN) return true;
      }
    } catch (_) {}

    try {
      var referrerOrigin = new URL(document.referrer).origin;
      debug('referrer origin:', referrerOrigin);
      return referrerOrigin === COLOR_MAGIC_ORIGIN;
    } catch (err) {
      debug('referrer parse failed; treating framed page as embedded', err);
      return true;
    }
  }

  if (hasColorMagicParent()) {
    debug('inside ColorMagic wrapper; no redirect');
    return;
  }

  if (window.top !== window.self) {
    debug('inside non-ColorMagic iframe; no redirect');
    return;
  }

  debug('probing health endpoint:', HEALTH_URL);

  var controller = typeof AbortController === 'function' ? new AbortController() : null;
  var timeout = controller
    ? window.setTimeout(function () {
        debug('health probe timed out');
        controller.abort();
      }, 1200)
    : null;

  fetch(HEALTH_URL + '?t=' + Date.now(), {
    method: 'GET',
    mode: 'cors',
    cache: 'no-store',
    signal: controller ? controller.signal : undefined,
  })
    .then(function (response) {
      debug('health response:', response.status, response.ok);
      if (!response.ok) return null;
      return response.json();
    })
    .then(function (data) {
      debug('health payload:', data);
      if (!data || data.ok !== true) return;
      var redirectUrl = VIEW_URL + encodeURIComponent(window.location.href);
      debug('redirecting to:', redirectUrl);
      window.location.replace(redirectUrl);
    })
    .catch(function (err) {
      debug('health probe failed; staying on Arctic', err);
    })
    .finally(function () {
      if (timeout) window.clearTimeout(timeout);
    });
})();
