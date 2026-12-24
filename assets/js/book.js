(function () {
  var toc = document.querySelector('.book-toc');
  var tocBtn = document.querySelector('.toc-toggle-btn');
  if (!toc) {
    if (tocBtn) tocBtn.style.display = 'none';
    return;
  }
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
// ---- giscus 评论区主题与网站明暗切换实时同步 ----
(function () {
  if (!document.querySelector('.comments')) return;
  var observer = new MutationObserver(function () {
    var frame = document.querySelector('iframe.giscus-frame');
    if (!frame || !frame.contentWindow) return;
    var theme = document.documentElement.hasAttribute('data-dark-mode') ? 'dark' : 'light';
    frame.contentWindow.postMessage({ giscusMessage: 'setTheme', theme: theme }, 'https://giscus.app');
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-dark-mode'] });
})();