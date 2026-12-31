/*
 * Column sorting for the projects table (projects/index.html).
 *
 * The page ships already sorted by year, newest first, with that state written into the
 * markup, so on load this file only wires up the buttons. It reorders rows on load only if
 * the server order ever disagrees with the declared sort; in the normal case the list is
 * not touched at all, so there is nothing to shift.
 *
 * Rows are moved, never rebuilt: the same <li> elements are re-appended in the new order.
 * That keeps .is-open, aria-expanded and focusable children intact, and projects.js keeps
 * working because it listens on the list (event delegation), not on individual rows.
 */
(function () {
  'use strict';

  var tables = document.querySelectorAll('[data-project-table]');
  if (!tables.length) return;

  var ARROWS = { asc: '\u2191', desc: '\u2193' }; // ↑ ↓

  // Year reads best newest-first; text columns read best A to Z.
  var FIRST_DIR = { name: 'asc', category: 'asc', year: 'desc' };

  // Spoken wording for each key and direction, used in aria-labels and the live region.
  var WORDS = {
    name: { asc: 'A to Z', desc: 'Z to A' },
    category: { asc: 'A to Z', desc: 'Z to A' },
    year: { asc: 'oldest first', desc: 'newest first' }
  };

  // One collator for every comparison: case- and accent-insensitive, and "project 2"
  // sorts before "project 10". Older browsers without Intl fall back to localeCompare.
  var compareText = (window.Intl && Intl.Collator)
    ? new Intl.Collator(undefined, { sensitivity: 'base', numeric: true }).compare
    : function (a, b) {
      return a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true });
    };

  function isKey(key) {
    return Object.prototype.hasOwnProperty.call(FIRST_DIR, key);
  }

  function opposite(dir) {
    return dir === 'asc' ? 'desc' : 'asc';
  }

  // Snapshot the sortable values once; the rows themselves never change.
  function readRows(list) {
    var items = list.querySelectorAll('[data-project-item]');
    var rows = [];
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var year = parseInt(el.getAttribute('data-year'), 10);
      rows.push({
        el: el,
        index: i, // original position, the last resort so ties are deterministic
        name: el.getAttribute('data-name') || '',
        category: el.getAttribute('data-category') || '',
        year: isNaN(year) ? 0 : year
      });
    }
    return rows;
  }

  function compareBy(key, a, b) {
    return key === 'year' ? a.year - b.year : compareText(a[key], b[key]);
  }

  // Primary key in the chosen direction; ties fall back to year newest first, then name
  // A to Z, whatever the primary direction is, so equal rows never appear to shuffle.
  function comparator(key, dir) {
    var sign = dir === 'asc' ? 1 : -1;
    return function (a, b) {
      return sign * compareBy(key, a, b) ||
        b.year - a.year ||
        compareText(a.name, b.name) ||
        a.index - b.index;
    };
  }

  function sameOrder(rows, sorted) {
    for (var i = 0; i < rows.length; i++) {
      if (rows[i] !== sorted[i]) return false;
    }
    return true;
  }

  // One fragment append, so the list reflows once rather than once per row.
  function reorder(list, sorted) {
    // projects.js may still be pinning a just-toggled row's header in place; once rows
    // move, following that header would yank the page, so tell it to stop first.
    document.dispatchEvent(new CustomEvent('projects:sort'));
    var frag = document.createDocumentFragment();
    for (var i = 0; i < sorted.length; i++) frag.appendChild(sorted[i].el);
    list.appendChild(frag);
  }

  function labelFor(key, dir, active) {
    if (!active) return 'Sort by ' + key + ', ' + WORDS[key][FIRST_DIR[key]];
    return 'Sorted by ' + key + ', ' + WORDS[key][dir] +
      '. Activate to sort ' + WORDS[key][opposite(dir)];
  }

  // Only touch attributes and text that actually change, so a no-op sync on load
  // costs nothing and can't trigger a layout shift.
  function syncButtons(buttons, key, dir) {
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var btnKey = btn.getAttribute('data-sort-key');
      if (!isKey(btnKey)) continue;
      var active = btnKey === key;

      if (active) btn.setAttribute('data-sort-active', '');
      else btn.removeAttribute('data-sort-active');

      var label = labelFor(btnKey, dir, active);
      if (btn.getAttribute('aria-label') !== label) btn.setAttribute('aria-label', label);

      var arrow = btn.querySelector('.project-sort-dir');
      var text = active ? ARROWS[dir] : '';
      if (arrow && arrow.textContent !== text) arrow.textContent = text;
    }
  }

  function initTable(table) {
    var list = table.querySelector('[data-project-list]');
    if (!list) return;
    // button[...] on purpose: the list itself also carries data-sort-key.
    var buttons = table.querySelectorAll('button[data-sort-key]');
    var status = table.querySelector('[data-sort-status]');
    var rows = readRows(list);

    var key = list.getAttribute('data-sort-key');
    var dir = list.getAttribute('data-sort-dir');
    if (!isKey(key)) key = 'year';
    if (dir !== 'asc' && dir !== 'desc') dir = FIRST_DIR[key];

    function apply(newKey, newDir) {
      var sorted = rows.slice().sort(comparator(newKey, newDir));
      if (!sameOrder(rows, sorted)) reorder(list, sorted);
      rows = sorted;
      key = newKey;
      dir = newDir;
      list.setAttribute('data-sort-key', key);
      list.setAttribute('data-sort-dir', dir);
      syncButtons(buttons, key, dir);
    }

    // Silent on load: no live-region message, and no DOM moves if the server order is
    // already right (the normal case).
    apply(key, dir);

    function onClick(event) {
      var newKey = event.currentTarget.getAttribute('data-sort-key');
      if (!isKey(newKey)) return;
      var newDir = newKey === key ? opposite(dir) : FIRST_DIR[newKey];
      apply(newKey, newDir);
      if (status) status.textContent = 'Sorted by ' + key + ', ' + WORDS[key][dir];
      backToTop();
    }

    // If the labels are stuck (page scrolled past the top of the table), the rows that
    // were under them are now different rows, possibly the open one with its name hidden.
    // Scroll back to where the table starts so the new order reads from its first row.
    function backToTop() {
      var labels = table.querySelector('[data-project-columns]');
      if (!labels) return;
      var stickyTop = parseFloat(getComputedStyle(labels).top) || 0;
      var tableTop = table.getBoundingClientRect().top;
      if (tableTop < stickyTop) window.scrollBy(0, tableTop - stickyTop);
    }

    // Phones hide the category label (see _sass/projects.scss), so a category sort
    // would have no visible arrow there: fall back to the default sort, silently.
    if (window.matchMedia) {
      var phone = window.matchMedia('(max-width: 640px)');
      var onPhone = function () {
        if (phone.matches && key === 'category') apply('year', FIRST_DIR.year);
      };
      if (phone.addEventListener) phone.addEventListener('change', onPhone);
      else if (phone.addListener) phone.addListener(onPhone);
      onPhone();
    }

    // Native <button>s, so Enter and Space already arrive here as clicks.
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', onClick);
    }
  }

  for (var i = 0; i < tables.length; i++) initTable(tables[i]);
})();
