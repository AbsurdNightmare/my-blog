/* StackPilot — 交互脚本（无外部依赖） */
(function () {
  'use strict';

  /* ---------- 移动端导航 ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuClose = document.getElementById('mobile-menu-close');
  var menuBackdrop = document.getElementById('menu-backdrop');

  function menuIsOpen() {
    return navToggle.getAttribute('aria-expanded') === 'true';
  }

  function openMenu() {
    mobileMenu.hidden = false;
    menuBackdrop.hidden = false;
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', '关闭菜单');
    document.body.classList.add('is-locked');
    var firstLink = mobileMenu.querySelector('.mobile-menu__nav a');
    if (firstLink) firstLink.focus();
  }

  function closeMenu(returnFocus) {
    if (!menuIsOpen()) return;
    mobileMenu.hidden = true;
    menuBackdrop.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '打开菜单');
    document.body.classList.remove('is-locked');
    if (returnFocus) navToggle.focus();
  }

  navToggle.addEventListener('click', function () {
    if (menuIsOpen()) closeMenu(true);
    else openMenu();
  });
  menuClose.addEventListener('click', function () { closeMenu(true); });
  menuBackdrop.addEventListener('click', function () { closeMenu(true); });

  mobileMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var targetId = link.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (link.hasAttribute('data-open-signup')) return; // 由弹窗逻辑接管
      if (!target) return;
      closeMenu(false);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', function () {
        target.removeAttribute('tabindex');
      }, { once: true });
    });
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 760 && menuIsOpen()) closeMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuIsOpen()) {
      event.preventDefault();
      closeMenu(true);
      return;
    }
    if (event.key === 'Tab' && menuIsOpen()) {
      var focusables = [navToggle].concat(
        Array.prototype.slice.call(mobileMenu.querySelectorAll('a[href], button:not([disabled])'))
      );
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- 首屏清单勾选 ---------- */
  var taskInputs = Array.prototype.slice.call(document.querySelectorAll('#task-list .task__input'));
  var taskCounter = document.getElementById('task-counter');
  var taskProgress = document.getElementById('task-progress');

  function updateTaskProgress() {
    var done = 0;
    taskInputs.forEach(function (input) {
      var item = input.closest('.task-item');
      if (item) item.classList.toggle('is-done', input.checked);
      if (input.checked) done += 1;
    });
    taskCounter.textContent = '已完成 ' + done + ' / ' + taskInputs.length;
    taskProgress.style.width = (done / taskInputs.length * 100) + '%';
  }
  taskInputs.forEach(function (input) { input.addEventListener('change', updateTaskProgress); });
  updateTaskProgress();

  /* ---------- 价格月付 / 年付切换 ---------- */
  var billingButtons = Array.prototype.slice.call(document.querySelectorAll('#billing-toggle .billing-btn'));
  var teamPrice = document.getElementById('team-price');
  var teamBilling = document.getElementById('team-billing');
  var teamSaving = document.getElementById('team-saving');
  var teamCta = document.getElementById('team-cta');
  var billingCaption = document.getElementById('billing-caption');
  var currentCycle = 'monthly';

  var billingCopy = {
    monthly: {
      price: '99',
      billing: '按月结算，99 元 / 人 / 月，可随时调整席位',
      saving: '当前按月结算，暂无年付节省',
      hasSavings: false,
      caption: '按月结算，可随时切换'
    },
    yearly: {
      price: '79',
      billing: '按年结算，948 元 / 人 / 年（79 元 / 人 / 月），相当于月付八折',
      saving: '每年节省 240 元/人',
      hasSavings: true,
      caption: '按年结算，相当于月付八折'
    }
  };

  function setBillingCycle(cycle) {
    var copy = billingCopy[cycle];
    if (!copy) return;
    currentCycle = cycle;
    billingButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-cycle') === cycle;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    teamPrice.textContent = copy.price;
    teamBilling.textContent = copy.billing;
    teamSaving.textContent = copy.saving;
    teamSaving.classList.toggle('has-savings', copy.hasSavings);
    billingCaption.textContent = copy.caption;
    teamCta.setAttribute('data-cycle', cycle);
  }

  billingButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setBillingCycle(btn.getAttribute('data-cycle'));
    });
  });

  /* ---------- 演示表单弹窗 ---------- */
  var dialog = document.getElementById('signup-dialog');
  var dialogClose = document.getElementById('dialog-close');
  var dialogCancel = document.getElementById('dialog-cancel');
  var successClose = document.getElementById('success-close');
  var signupForm = document.getElementById('signup-form');
  var signupSuccess = document.getElementById('signup-success');
  var selectedPlanText = document.getElementById('selected-plan-text');
  var successText = document.getElementById('success-text');
  var signupEmail = document.getElementById('signup-email');
  var lastTrigger = null;
  var chosenPlan = { name: 'Starter', cycle: 'monthly' };

  function planDescription(name, cycle) {
    if (name === 'Team') {
      return cycle === 'yearly'
        ? 'Team · 年付 79 元 / 人 / 月（每年节省 240 元/人）'
        : 'Team · 月付 99 元 / 人 / 月';
    }
    return 'Starter · 永久免费（每月 3 个进行中的评审）';
  }

  function openSignup(planName, cycle, trigger) {
    chosenPlan = { name: planName || 'Starter', cycle: cycle === 'yearly' ? 'yearly' : 'monthly' };
    lastTrigger = trigger || document.activeElement;
    selectedPlanText.textContent = planDescription(chosenPlan.name, chosenPlan.cycle);
    signupForm.hidden = false;
    signupSuccess.hidden = true;
    signupForm.reset();
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    signupEmail.focus();
  }

  function closeSignup() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  document.querySelectorAll('[data-open-signup]').forEach(function (trigger) {
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      closeMenu(false);
      openSignup(trigger.getAttribute('data-open-signup'), trigger.getAttribute('data-cycle') || currentCycle, trigger);
    });
  });

  dialogClose.addEventListener('click', closeSignup);
  dialogCancel.addEventListener('click', closeSignup);
  successClose.addEventListener('click', closeSignup);

  signupForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!signupForm.reportValidity()) return;
    successText.textContent = '已选择 ' + planDescription(chosenPlan.name, chosenPlan.cycle) + '。这是本地演示，没有发生任何真实注册或扣费。';
    signupForm.hidden = true;
    signupSuccess.hidden = false;
    successClose.focus();
  });

  dialog.addEventListener('close', function () {
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  });

  dialog.addEventListener('click', function (event) {
    if (event.target !== dialog) return;
    var rect = dialog.getBoundingClientRect();
    var outside = event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) closeSignup();
  });
})();
