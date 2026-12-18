(function ($) {
  const $body = $("body");
  const $menu = $("#menu");
  let isLocked = false;

  const lock = function () {
    if (isLocked) return false;
    isLocked = true;
    window.setTimeout(function () {
      isLocked = false;
    }, 350);
    return true;
  };

  const hideMenu = function () {
    if (lock()) $body.removeClass("is-menu-visible");
  };

  const toggleMenu = function () {
    if (lock()) $body.toggleClass("is-menu-visible");
  };

  $menu.wrapInner('<div class="inner"></div>');
  const $menuInner = $menu.children(".inner");

  $menuInner
    .on("click", function (event) {
      event.stopPropagation();
    })
    .on("click", "a", function (event) {
      const href = $(this).attr("href");
      event.preventDefault();
      event.stopPropagation();
      hideMenu();
      window.setTimeout(function () {
        window.location.href = href;
      }, 250);
    });

  $menu
    .on("click", function (event) {
      event.stopPropagation();
      event.preventDefault();
      $body.removeClass("is-menu-visible");
    })
    .append('<a class="close" href="#menu">Close</a>');

  $menuInner.find(".links").append(
    '<li><a href="/index.html">Home</a></li><li><a href="/aboutme.html">About me</a></li>'
  );

  $body
    .on("click", 'a[href="#menu"]', function (event) {
      event.preventDefault();
      event.stopPropagation();
      toggleMenu();
    })
    .on("click", hideMenu)
    .on("keydown", function (event) {
      if (event.key === "Escape" || event.keyCode === 27) hideMenu();
    });

  $("#footer").append(`
    <div class="inner">
      <ul class="icons">
        <li><a href="https://github.com/gpaparaz?tab=repositories" target="_blank" class="icon bi bi-github" style="font-size: 1.2em !important"><span class="label">Github</span></a></li>
        <li><a href="https://www.linkedin.com/in/giorgia-p-49a30a232/" target="_blank" class="icon bi bi-linkedin" style="font-size: 1.2em !important"><span class="label">Linkedin</span></a></li>
      </ul>
      <ul class="copyright">
        <li>&copy; Giorgia Paparazzo 2022</li>
        <li>All rights reserved.</li>
      </ul>
    </div>
  `);
})(jQuery);
