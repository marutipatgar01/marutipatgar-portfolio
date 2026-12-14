$(function () {
  // Mobile menu
  $('#menu-btn').on('click', function () {
    var open = $('#nav-list').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });

  // Animate skill bars when they scroll into view
  function showBars() {
    $('.bar span').each(function () {
      var $b = $(this);
      if (!$b.data('done') && $b.offset().top < $(window).scrollTop() + $(window).height()) {
        $b.css('width', $b.data('level') + '%').data('done', true);
      }
    });
  }
  showBars();
  $(window).on('scroll', showBars);

  // Print resume
  $('#print-btn').on('click', function () { window.print(); });

  // Contact form validation
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $('.err').text('');
    var name = $.trim($('#cname').val());
    var email = $.trim($('#cemail').val());
    var msg = $.trim($('#cmsg').val());
    if (name.length < 2) { $('#e-name').text('Enter your name.'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#e-email').text('Enter a valid email address.'); ok = false; }
    if (msg.length < 10) { $('#e-msg').text('Write at least 10 characters.'); ok = false; }
    if (ok) {
      $('#thanks-name').text(name);
      $(this).slideUp();
      $('#thanks').slideDown();
    }
  });
});
