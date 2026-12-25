/* SM Digital Marketing — request form before WhatsApp */
(function () {
  var LANG = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0 ? 'en' : 'ar';
  var PHONE = '201118939325';

  var T = {
    ar: {
      dir: 'rtl',
      title: 'ابعت طلبك',
      sub: 'اكتب بياناتك واللي محتاجه، ورسالتك هتوصلنا كاملة على واتساب.',
      name: 'الاسم',
      namePh: 'اسمك',
      phone: 'رقم الموبايل',
      phonePh: '01xxxxxxxxx',
      service: 'نوع الخدمة',
      servicePh: 'اختار الخدمة',
      details: 'تفاصيل الطلب',
      detailsPh: 'اكتب اللي محتاجه: نوع الشغل، عدد الفيديوهات، المدة، أي تفاصيل تفيدنا.',
      budget: 'الميزانية التقريبية',
      budgetPh: 'اختياري',
      optional: '(اختياري)',
      send: 'ابعت الطلب على واتساب',
      close: 'إلغاء',
      req: 'الحقل ده مطلوب',
      nameErr: 'اكتب اسمك',
      phoneErr: 'اكتب رقم موبايل صحيح',
      serviceErr: 'اختار الخدمة',
      detailsErr: 'اكتب تفاصيل الطلب (10 حروف على الأقل)',
      opening: 'بنفتح واتساب… لو مفتحش، اضغط هنا.',
      services: ['إدارة السوشيال ميديا', 'الميديا بايينج', 'التصميم والهوية البصرية', 'كتابة المحتوى والاستراتيجية', 'تصوير ومونتاج الفيديو', 'بناء وتطوير البراند'],
      msgHead: 'طلب جديد من موقع SM Digital Marketing',
      mName: 'الاسم',
      mPhone: 'رقم الموبايل',
      mService: 'الخدمة',
      mDetails: 'تفاصيل الطلب',
      mBudget: 'الميزانية التقريبية'
    },
    en: {
      dir: 'ltr',
      title: 'Send your request',
      sub: 'Fill in your details and what you need. It reaches us on WhatsApp as one complete message.',
      name: 'Name',
      namePh: 'Your name',
      phone: 'Mobile number',
      phonePh: '01xxxxxxxxx',
      service: 'Service',
      servicePh: 'Choose a service',
      details: 'Request details',
      detailsPh: 'What you need: the type of work, number of videos, timeline, anything useful.',
      budget: 'Approximate budget',
      budgetPh: 'Optional',
      optional: '(optional)',
      send: 'Send on WhatsApp',
      close: 'Cancel',
      req: 'This field is required',
      nameErr: 'Enter your name',
      phoneErr: 'Enter a valid mobile number',
      serviceErr: 'Choose a service',
      detailsErr: 'Describe the request (at least 10 characters)',
      opening: 'Opening WhatsApp… if it does not open, tap here.',
      services: ['Social media management', 'Media buying', 'Design & visual identity', 'Content & strategy', 'Video production', 'Brand building'],
      msgHead: 'New request from the SM Digital Marketing website',
      mName: 'Name',
      mPhone: 'Mobile',
      mService: 'Service',
      mDetails: 'Request details',
      mBudget: 'Approximate budget'
    }
  }[LANG];

  var built = false, modal, form, live;

  function build() {
    if (built) return;
    built = true;

    modal = document.createElement('div');
    modal.className = 'rf-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'rf-title');
    modal.setAttribute('hidden', '');

    var opts = '<option value="">' + T.servicePh + '</option>';
    for (var i = 0; i < T.services.length; i++) {
      opts += '<option value="' + T.services[i] + '">' + T.services[i] + '</option>';
    }

    modal.innerHTML =
      '<div class="rf-back" data-rf-close></div>' +
      '<div class="rf-box" dir="' + T.dir + '">' +
        '<button type="button" class="rf-x" data-rf-close aria-label="' + T.close + '">&times;</button>' +
        '<h2 id="rf-title">' + T.title + '</h2>' +
        '<p class="rf-sub">' + T.sub + '</p>' +
        '<form novalidate>' +
          '<label for="rf-name">' + T.name + '</label>' +
          '<input id="rf-name" name="name" type="text" autocomplete="name" placeholder="' + T.namePh + '">' +
          '<span class="rf-err" data-err="name"></span>' +
          '<label for="rf-phone">' + T.phone + '</label>' +
          '<input id="rf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="' + T.phonePh + '">' +
          '<span class="rf-err" data-err="phone"></span>' +
          '<label for="rf-service">' + T.service + '</label>' +
          '<select id="rf-service" name="service">' + opts + '</select>' +
          '<span class="rf-err" data-err="service"></span>' +
          '<label for="rf-details">' + T.details + '</label>' +
          '<textarea id="rf-details" name="details" rows="4" placeholder="' + T.detailsPh + '"></textarea>' +
          '<span class="rf-err" data-err="details"></span>' +
          '<label for="rf-budget">' + T.budget + ' <span class="rf-opt">' + T.optional + '</span></label>' +
          '<input id="rf-budget" name="budget" type="text" placeholder="' + T.budgetPh + '">' +
          '<div class="rf-actions">' +
            '<button type="submit" class="btn">' + T.send + '</button>' +
            '<button type="button" class="btn ghost" data-rf-close>' + T.close + '</button>' +
          '</div>' +
          '<p class="rf-live" aria-live="polite"></p>' +
        '</form>' +
      '</div>';

    document.body.appendChild(modal);
    form = modal.querySelector('form');
    live = modal.querySelector('.rf-live');

    form.addEventListener('submit', onSubmit);
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-rf-close')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) close();
    });
  }

  function open() {
    build();
    modal.removeAttribute('hidden');
    document.body.classList.add('rf-open');
    var first = modal.querySelector('#rf-name');
    if (first) setTimeout(function () { first.focus(); }, 30);
  }

  function close() {
    if (!modal) return;
    modal.setAttribute('hidden', '');
    document.body.classList.remove('rf-open');
    var fl = document.querySelector('.wa-float');
    if (fl) fl.focus();
  }

  function setErr(name, msg) {
    var el = form.querySelector('[data-err="' + name + '"]');
    var field = form.querySelector('[name="' + name + '"]');
    if (el) el.textContent = msg || '';
    if (field) {
      if (msg) field.classList.add('rf-bad');
      else field.classList.remove('rf-bad');
    }
  }

  function digits(s) {
    return (s || '')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 1776); })
      .replace(/[^\d+]/g, '');
  }

  function onSubmit(e) {
    e.preventDefault();
    var name = (form.name.value || '').trim();
    var phone = digits(form.phone.value);
    var service = form.service.value;
    var details = (form.details.value || '').trim();
    var budget = (form.budget.value || '').trim();
    var ok = true;

    if (name.length < 2) { setErr('name', T.nameErr); ok = false; } else setErr('name', '');
    if (phone.replace(/^\+/, '').length < 8 || phone.replace(/^\+/, '').length > 15) { setErr('phone', T.phoneErr); ok = false; } else setErr('phone', '');
    if (!service) { setErr('service', T.serviceErr); ok = false; } else setErr('service', '');
    if (details.length < 10) { setErr('details', T.detailsErr); ok = false; } else setErr('details', '');

    if (!ok) {
      var bad = form.querySelector('.rf-bad');
      if (bad) bad.focus();
      return;
    }

    var lines = [
      T.msgHead,
      '',
      T.mName + ': ' + name,
      T.mPhone + ': ' + phone,
      T.mService + ': ' + service,
      T.mDetails + ': ' + details
    ];
    if (budget) lines.push(T.mBudget + ': ' + budget);

    var url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
    live.innerHTML = '<a href="' + url + '" target="_blank" rel="noopener">' + T.opening + '</a>';
    var w = window.open(url, '_blank');
    if (!w) live.querySelector('a').click();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="wa.me/"]') : null;
    if (!a) return;
    e.preventDefault();
    open();
  }, true);
})();
