/*
 * Accordion behaviour for the projects list (projects/index.html).
 *
 * CSS owns the visuals (the 0fr -> 1fr grid-rows transition, visibility, image scale);
 * this file only owns state: which item has .is-open, and the matching aria-expanded.
 *
 * Scroll compensation: when a row opens or closes, rows above it can change height and
 * push the clicked header up or down. We keep the clicked header pinned in the viewport
 * by scrolling the window by however far it moved, every frame of the transition. The
 * list sets overflow-anchor:none so the browser doesn't also try to do this for us.
 */
(function () {
  'use strict';

  var lists = document.querySelectorAll('[data-project-list]');
  if (!lists.length) return;

  var FALLBACK_MS = 300; // matches --project-dur in _sass/projects.scss
  var BUFFER_MS = 50;    // a little extra so the final frame of the transition is covered

  var reducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  // Accepts "300ms", "0.3s" or nothing; anything unparseable falls back to 300ms.
  function parseDuration(value) {
    var v = (value || '').trim();
    var n = parseFloat(v);
    if (isNaN(n)) return FALLBACK_MS;
    if (/ms$/i.test(v)) return n;
    if (/s$/i.test(v)) return n * 1000;
    return FALLBACK_MS;
  }

  // Only one compensation loop can run at a time across the page, since they all
  // drive the same window scroll position.
  var rafId = 0;

  function stopCompensating() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  // Scroll by however far the anchor moved since `startTop` was recorded.
  function compensate(anchor, startTop) {
    var delta = anchor.getBoundingClientRect().top - startTop;
    if (delta) window.scrollBy(0, delta);
  }

  // Runs on each frame for the length of the transition. rAF callbacks run after the
  // browser advances transitions for the frame, so the rect we read here is the one that
  // is about to be painted, and the scroll lands in the same frame (no visible jump).
  function compensateFor(anchor, startTop, durationMs) {
    var end = performance.now() + durationMs + BUFFER_MS;
    function frame(now) {
      compensate(anchor, startTop);
      rafId = now < end ? requestAnimationFrame(frame) : 0;
    }
    rafId = requestAnimationFrame(frame);
  }

  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    var toggle = item.querySelector('[data-project-toggle]');
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function toggleItem(list, item) {
    stopCompensating();

    // Pin the header the user clicked; fall back to the item itself if markup changes.
    var anchor = item.querySelector('.project-header') || item;
    var startTop = anchor.getBoundingClientRect().top;
    var opening = !item.classList.contains('is-open');

    // A row partly tucked under the sticky column labels would open with its name
    // still covered; pin it just below the labels instead, so it slides into view.
    var table = list.closest('[data-project-table]');
    var labels = table && table.querySelector('[data-project-columns]');
    if (opening && labels) {
      var floor = labels.getBoundingClientRect().bottom;
      if (startTop < floor) startTop = floor;
    }

    // At most one open row: close whichever other row is open in this list.
    if (opening) {
      var others = list.querySelectorAll('[data-project-item].is-open');
      for (var i = 0; i < others.length; i++) {
        if (others[i] !== item) setOpen(others[i], false);
      }
    }
    setOpen(item, opening);

    var duration = parseDuration(
      getComputedStyle(list).getPropertyValue('--project-dur')
    );

    if (reducedMotion.matches || duration <= 0) {
      // No transition, so the layout change is instant: reading the rect forces layout
      // now and one correction is enough.
      compensate(anchor, startTop);
    } else {
      compensateFor(anchor, startTop, duration);
    }
  }

  function initList(list) {
    // Make aria-expanded match whatever state the markup shipped with.
    var items = list.querySelectorAll('[data-project-item]');
    for (var i = 0; i < items.length; i++) {
      setOpen(items[i], items[i].classList.contains('is-open'));
    }

    // One delegated listener per list. Title links and "Go to Project Page" are separate
    // elements (not inside the toggle), so their clicks fall through untouched.
    list.addEventListener('click', function (event) {
      var toggle = event.target.closest('[data-project-toggle]');
      if (!toggle || !list.contains(toggle)) return;
      var item = toggle.closest('[data-project-item]');
      if (item) toggleItem(list, item);
    }, { passive: true });

    // Escape inside an open row closes it and puts focus back on its header, so keyboard
    // users aren't left focused on a link that is about to become hidden.
    list.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' && event.key !== 'Esc') return;
      var item = event.target.closest('[data-project-item].is-open');
      if (!item || !list.contains(item)) return;
      var toggle = item.querySelector('[data-project-toggle]');
      toggleItem(list, item);
      // preventScroll: our own compensation already keeps the header in place.
      if (toggle) toggle.focus({ preventScroll: true });
    });
  }

  for (var i = 0; i < lists.length; i++) initList(lists[i]);

  // If the user starts scrolling mid-transition, stop pinning so we don't fight them.
  var stopOpts = { passive: true };
  window.addEventListener('wheel', stopCompensating, stopOpts);
  window.addEventListener('touchstart', stopCompensating, stopOpts);
  // Sent by projects-sort.js just before it reorders the rows
  document.addEventListener('projects:sort', stopCompensating);
  var SCROLL_KEYS = /^(PageUp|PageDown|ArrowUp|ArrowDown|Home|End)$/;
  window.addEventListener('keydown', function (event) {
    if (SCROLL_KEYS.test(event.key)) stopCompensating();
  });
})();
