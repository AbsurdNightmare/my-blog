(function () {
  var root = document.documentElement;
  var navToggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('book-menu');
  var menuBtn = document.querySelector('.book-header label[for="nav-toggle"]');

  // ---------- 抽屉：body 滚动锁 + Esc + 焦点归还 ----------
  function syncBodyLock() {
    var open = !!(navToggle && navToggle.checked);
    document.body.classList.toggle('drawer-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (navToggle) {
    navToggle.addEventListener('change', function () {
      syncBodyLock();
      if (!navToggle.checked && navToggle.dataset.wasOpen === '1' && menuBtn) {
        menuBtn.focus();
      }
      navToggle.dataset.wasOpen = navToggle.checked ? '1' : '0';
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navToggle && navToggle.checked) {
      navToggle.checked = false;
      syncBodyLock();
      navToggle.dataset.wasOpen = '0';
      if (menuBtn) menuBtn.focus();
    }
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

  // 点击菜单内链接后自动收起抽屉
  if (menu) {
    menu.querySelectorAll('a[href]').forEach(function (a) {
      a.addEventListener('click', function () {
        if (navToggle && navToggle.checked) {
          navToggle.checked = false;
          syncBodyLock();
          navToggle.dataset.wasOpen = '0';
        }
      });
    });
  }

  // ---------- 手机顶栏主题按钮（#mode-mobile）：与 #mode 同步 ----------
  var mobileMode = document.getElementById('mode-mobile');
  if (mobileMode) {
    mobileMode.addEventListener('click', function () {
      var dark = root.hasAttribute('data-dark-mode');
      if (dark) {
        root.removeAttribute('data-dark-mode');
        try { localStorage.setItem('theme', 'light'); } catch (err) {}
      } else {
        root.setAttribute('data-dark-mode', '');
        try { localStorage.setItem('theme', 'dark'); } catch (err) {}
      }
    });
  }
})();

// ============================================================
// 阅读进度、目录高亮、代码块工具条
// ============================================================
(function () {
  var root = document.documentElement;
  var article = document.querySelector('.blog-content');
  var toc = document.querySelector('.book-toc');

  // ---- 正文阅读进度 → CSS 变量 --read-progress（0~1） ----
  var ticking = false;
  function updateProgress() {
    ticking = false;
    if (!article) return;
    var rect = article.getBoundingClientRect();
    var vh = window.innerHeight || root.clientHeight;
    var total = rect.height - vh * 0.55;
    var passed = -rect.top + vh * 0.25;
    var p = total > 0 ? passed / total : (rect.bottom < vh ? 1 : 0);
    p = Math.max(0, Math.min(1, p));
    root.style.setProperty('--read-progress', p.toFixed(4));
  }
  function requestProgress() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }
  if (article) {
    updateProgress();
    window.addEventListener('scroll', requestProgress, { passive: true });
    window.addEventListener('resize', requestProgress);
  }

  // ---- 目录高亮：按滚动位置取最后一个进入视口上部的标题 ----
  if (!toc) return;
  var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  var pairs = [];
  links.forEach(function (a) {
    var id = '';
    try { id = decodeURIComponent(a.getAttribute('href').slice(1)); } catch (e) { id = a.getAttribute('href').slice(1); }
    var el = document.getElementById(id);
    if (el) pairs.push({ el: el, link: a });
  });
  if (!pairs.length) return;

  var activeLink = null;
  var tickingToc = false;
  function updateToc() {
    tickingToc = false;
    var offset = 120;
    var current = pairs[0].link;
    for (var i = 0; i < pairs.length; i++) {
      if (pairs[i].el.getBoundingClientRect().top - offset <= 0) {
        current = pairs[i].link;
      } else {
        break;
      }
    }
    // 页面滚到底时高亮最后一项
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
      current = pairs[pairs.length - 1].link;
    }
    if (current !== activeLink) {
      if (activeLink) {
        activeLink.classList.remove('active');
        activeLink.removeAttribute('aria-current');
      }
      current.classList.add('active');
      current.setAttribute('aria-current', 'location');
      activeLink = current;

      // 当前项超出目录可视区时，把目录内部滚到合适位置（只滚目录自身）
      var tocRect = toc.getBoundingClientRect();
      var linkRect = current.getBoundingClientRect();
      if (linkRect.top < tocRect.top + 16) {
        toc.scrollTop -= (tocRect.top + 16 - linkRect.top);
      } else if (linkRect.bottom > tocRect.bottom - 16) {
        toc.scrollTop += (linkRect.bottom - (tocRect.bottom - 16));
      }
    }
  }
  function requestToc() {
    if (!tickingToc) {
      tickingToc = true;
      window.requestAnimationFrame(updateToc);
    }
  }
  updateToc();
  window.addEventListener('scroll', requestToc, { passive: true });
  window.addEventListener('resize', requestToc);

  links.forEach(function (a) {
    a.addEventListener('click', function () {
      if (activeLink) {
        activeLink.classList.remove('active');
        activeLink.removeAttribute('aria-current');
      }
      activeLink = a;
      a.classList.add('active');
      a.setAttribute('aria-current', 'location');
    });
  });
})();

// ============================================================
// 代码块：语言标签 + 复制按钮（不依赖第三方高亮库）
// ============================================================
(function () {
  if (!navigator.clipboard) return;
  function copyText(text, btn) {
    var done = function () {
      var old = btn.textContent;
      btn.textContent = '已复制';
      window.setTimeout(function () { btn.textContent = old; }, 1400);
    };
    if (navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else {
      fallback(text, done);
    }
  }
  function fallback(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var blocks = document.querySelectorAll('.blog-content .highlight');
    blocks.forEach(function (block) {
      var code = block.querySelector('pre code');
      if (!code) return;
      var lang = code.getAttribute('data-lang') || '';
      if (!lang) {
        var cls = code.className.split(' ');
        for (var i = 0; i < cls.length; i++) {
          if (cls[i].indexOf('language-') === 0) { lang = cls[i].slice('language-'.length); break; }
        }
      }
      if (!lang) lang = 'code';

      var head = document.createElement('div');
      head.className = 'code-head';
      var label = document.createElement('span');
      label.className = 'code-lang';
      label.textContent = lang;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy';
      btn.textContent = '复制';
      btn.setAttribute('aria-label', '复制代码');
      btn.addEventListener('click', function () {
        copyText(code.innerText.replace(/\n$/, ''), btn);
      });
      head.appendChild(label);
      head.appendChild(btn);
      block.insertBefore(head, block.firstChild);
    });
  });
})();

// ============================================================
// giscus：初始主题与实时切换（自定义浅/深主题 URL）
// ============================================================
(function () {
  var box = document.querySelector('.comments[data-giscus-light]');
  if (!box) return;
  var LIGHT = box.getAttribute('data-giscus-light');
  var DARK = box.getAttribute('data-giscus-dark');

  function currentTheme() {
    return document.documentElement.hasAttribute('data-dark-mode') ? DARK : LIGHT;
  }

  function send(frame) {
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage({ giscus: { setConfig: { theme: currentTheme() } } }, 'https://giscus.app');
  }

  function syncAll() {
    box.querySelectorAll('iframe.giscus-frame').forEach(send);
  }

  new MutationObserver(syncAll).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-dark-mode']
  });

  new MutationObserver(function (records) {
    records.forEach(function (r) {
      r.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        if (n.matches && n.matches('iframe.giscus-frame')) {
          n.addEventListener('load', function () { send(n); });
          send(n);
        } else if (n.querySelectorAll) {
          n.querySelectorAll('iframe.giscus-frame').forEach(function (f) {
            f.addEventListener('load', function () { send(f); });
            send(f);
          });
        }
      });
    });
  }).observe(box, { childList: true, subtree: true });

  syncAll();
})();
