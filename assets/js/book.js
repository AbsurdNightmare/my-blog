(function () {
  var navToggle = document.getElementById('nav-toggle');
  var tocToggle = document.getElementById('toc-toggle');
  var toc = document.querySelector('.book-toc');
  var tocBtn = document.querySelector('.toc-toggle-btn');

  function closeDrawers() {
    if (navToggle) navToggle.checked = false;
    if (tocToggle) tocToggle.checked = false;
    syncBodyLock();
  }

  function syncBodyLock() {
    var open = (navToggle && navToggle.checked) || (tocToggle && tocToggle.checked);
    document.body.classList.toggle('drawer-open', !!open);
  }

  if (navToggle) navToggle.addEventListener('change', syncBodyLock);
  if (tocToggle) tocToggle.addEventListener('change', syncBodyLock);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawers();
  });

  document.querySelectorAll('label[role="button"]').forEach(function (label) {
    label.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var input = document.getElementById(label.getAttribute('for'));
        if (input) {
          input.checked = !input.checked;
          input.dispatchEvent(new Event('change'));
        }
      }
    });
  });

  if (!toc) {
    if (tocBtn) tocBtn.style.display = 'none';
    if (tocToggle) tocToggle.checked = false;
    return;
  }

  toc.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (tocToggle) {
        tocToggle.checked = false;
        syncBodyLock();
      }
    });
  });

  var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  var map = {};
  var headings = [];
  links.forEach(function (a) {
    var id = '';
    try { id = decodeURIComponent(a.getAttribute('href').slice(1)); } catch (e) { id = a.getAttribute('href').slice(1); }
    var el = document.getElementById(id);
    if (el) { map[id] = a; headings.push(el); }
  });
  if (!headings.length || !('IntersectionObserver' in window)) return;
  var active = null;
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        if (active) active.classList.remove('active');
        active = map[entry.target.id] || null;
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '0px 0px -72% 0px', threshold: 0 });
  headings.forEach(function (h) { obs.observe(h); });
})();

// ---- 代码高亮：待 DOM 就绪且页面存在代码块时再初始化 ----
document.addEventListener('DOMContentLoaded', function () {
  if (window.hljs && document.querySelector('.blog-content pre code')) {
    window.hljs.highlightAll();
  }
});

// ---- giscus 评论区主题与网站明暗切换实时同步 ----
(function () {
  var container = document.querySelector('.comments');
  if (!container) return;

  function syncCommentsTheme() {
    var frame = document.querySelector('iframe.giscus-frame');
    if (!frame || !frame.contentWindow) return;
    var theme = document.documentElement.hasAttribute('data-dark-mode') ? 'dark' : 'light';
    frame.contentWindow.postMessage({ giscus: { setConfig: { theme: theme } } }, 'https://giscus.app');
  }

  new MutationObserver(syncCommentsTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-dark-mode']
  });
  new MutationObserver(syncCommentsTheme).observe(container, {
    childList: true,
    subtree: true
  });
  syncCommentsTheme();
})();
