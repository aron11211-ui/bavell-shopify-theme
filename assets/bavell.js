document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('[data-bavell-menu-toggle]');
  var nav = document.querySelector('[data-bavell-nav]');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    document.documentElement.classList.toggle('bavell-nav-open', !isExpanded);
  });
});
