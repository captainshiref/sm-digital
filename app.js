/* SM Digital Marketing — small interactions */
(function () {
  var burger = document.getElementById('burger');
  var mnav = document.getElementById('mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') mnav.classList.remove('open');
    });
  }

  // Contact form -> WhatsApp
  var form = document.getElementById('reqForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };
      var name = get('f-name');
      var biz = get('f-biz');
      var service = get('f-service');
      var details = get('f-details');
      var lines = [];
      if (name) lines.push('الاسم: ' + name);
      if (biz) lines.push('النشاط: ' + biz);
      if (service) lines.push('الخدمة: ' + service);
      if (details) lines.push('التفاصيل: ' + details);
      var text = 'السلام عليكم، عايز أطلب خدمة من SM Digital Marketing.\n' + lines.join('\n');
      var url = 'https://wa.me/201118939325?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
    });
  }
})();
