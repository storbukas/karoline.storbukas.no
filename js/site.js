// Shows the byline bar once the headline has scrolled out of view.
(function () {
  var bar = document.querySelector('.byline');
  var head = document.querySelector('h1');
  if (!bar || !head || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    var away = !entries[0].isIntersecting;
    bar.classList.toggle('is-on', away);
    if (away) bar.removeAttribute('inert'); else bar.setAttribute('inert', '');
  }).observe(head);
})();
