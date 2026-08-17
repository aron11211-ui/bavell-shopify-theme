document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('[data-bavell-menu-toggle]');
  var nav = document.querySelector('[data-bavell-nav]');
  var mobileQuery = window.matchMedia('(max-width: 900px)');

  if (!toggle || !nav) return;

  function setNavState(isOpen) {
    var isMobile = mobileQuery.matches;
    var links = nav.querySelectorAll('a');

    toggle.setAttribute('aria-expanded', String(isMobile && isOpen));
    nav.setAttribute('aria-hidden', String(isMobile && !isOpen));
    document.documentElement.classList.toggle('bavell-nav-open', isMobile && isOpen);

    links.forEach(function (link) {
      if (isMobile && !isOpen) {
        link.setAttribute('tabindex', '-1');
      } else {
        link.removeAttribute('tabindex');
      }
    });
  }

  toggle.addEventListener('click', function () {
    var isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    setNavState(!isExpanded);
  });

  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener('change', function () {
      setNavState(false);
    });
  }

  setNavState(false);
});
