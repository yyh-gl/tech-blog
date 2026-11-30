document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

  function readStoredTheme() {
    var stored = null;
    try {
      stored = localStorage.getItem('theme');
    } catch (e) {}
    return (stored === 'light' || stored === 'dark') ? stored : null;
  }

  function writeStoredTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? '昼モードに切り替え' : '夜モードに切り替え');
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'light');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      var run = function () {
        applyTheme(next);
      };
      if (!reducedMotionMedia.matches && document.startViewTransition) {
        document.startViewTransition(run);
      } else {
        run();
      }
      writeStoredTheme(next);
    });
  }

  media.addEventListener('change', function (e) {
    if (readStoredTheme()) {
      return;
    }
    applyTheme(e.matches ? 'dark' : 'light');
  });
});
