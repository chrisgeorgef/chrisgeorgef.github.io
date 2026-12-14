// "Show more recommendations" button. Without JavaScript, all the quotes simply stay visible.
var more = document.getElementById('more-quotes');
var button = document.getElementById('show-more');
if (more && button) {
  more.hidden = true;
  button.hidden = false;
  button.addEventListener('click', function () {
    more.hidden = !more.hidden;
    button.setAttribute('aria-expanded', String(!more.hidden));
    button.textContent = more.hidden ? 'Show more recommendations' : 'Show fewer recommendations';
    if (!more.hidden) more.focus({ preventScroll: true });
    else button.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  });
}

// Phone menu: close it after choosing a section, on Escape, or on a tap outside.
var menu = document.getElementById('menu');
document.addEventListener('click', function (e) {
  if (e.target.closest('#menu a') || !e.target.closest('#menu')) menu.open = false;
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
});
// Close it too when the keyboard moves past it.
menu.addEventListener('focusout', function (e) {
  if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
});

// Email buttons: they open the visitor's email app. Many people have none set up, so also copy the address and show it under the button.
document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
  var address = link.getAttribute('href').slice(7).split('?')[0];
  var row = link.parentElement;
  var shown = row.nextElementSibling && row.nextElementSibling.classList.contains('mail'); // the Contact section already shows the address
  var note = document.createElement('p');
  note.className = 'mail-note';
  note.setAttribute('role', 'status');
  (shown ? row.nextElementSibling : row).after(note);
  function show(text) {
    note.textContent = '';
    if (!shown) note.appendChild(document.createElement('b')).textContent = address;
    note.appendChild(document.createElement('span')).textContent = text;
  }
  link.addEventListener('click', function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(address).then(function () { show('\u2713 Copied to clipboard'); }, function () { show('Copy this address to email me'); });
    } else {
      show('Copy this address to email me');
    }
  });
});

// A link to #templates from the My work page opens the templates straight away.
if (location.hash === '#templates') {
  var templates = document.querySelector('#templates details');
  if (templates) templates.open = true;
}
