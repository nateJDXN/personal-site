/*
 * The breadcrumb's "..." menu (_includes/breadcrumb-nav.html).
 *
 * It's a native <details>, so opening and closing on click already works without this
 * file. This only adds what <details> doesn't do by itself: close on a click anywhere
 * else, and on Escape (returning focus to the "..." so keyboard users aren't stranded).
 */
(function () {
  'use strict';

  var menus = document.querySelectorAll('[data-breadcrumb-more]');
  if (!menus.length) return;

  function closeAll(except) {
    for (var i = 0; i < menus.length; i++) {
      if (menus[i] !== except) menus[i].open = false;
    }
  }

  document.addEventListener('click', function (event) {
    closeAll(event.target.closest('[data-breadcrumb-more]'));
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' && event.key !== 'Esc') return;
    for (var i = 0; i < menus.length; i++) {
      if (!menus[i].open) continue;
      menus[i].open = false;
      var toggle = menus[i].querySelector('summary');
      if (toggle && menus[i].contains(document.activeElement)) toggle.focus();
    }
  });
})();
