// Невидимая статистика сайта (GoatCounter). На странице ничего не показывает.
// Собирает: заходы, страницу (RU/EN), откуда пришли, страну/город, браузер, ОС, размер экрана,
// плюс события: клики по контактам, открытие роликов, дочитали ли до конца, сколько пробыли.
// Свои визиты не считать: один раз открыть сайт с #toggle-goatcounter в конце адреса.
(function(){
  var CODE = 'tanzzaa'; // код сайта в GoatCounter (адрес tanzzaa.goatcounter.com)
  var lang = document.documentElement.lang || 'ru';

  window.goatcounter = window.goatcounter || {};
  window.goatcounter.endpoint = 'https://' + CODE + '.goatcounter.com/count';

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', window.goatcounter.endpoint);
  document.head.appendChild(s);

  // отправить событие; если счётчик ещё не загрузился — подождать
  var queue = [];
  function send(name, title){
    var e = {path: lang + '/' + name, title: title || name, event: true};
    if (window.goatcounter.count) window.goatcounter.count(e); else queue.push(e);
  }
  s.addEventListener('load', function(){
    while (queue.length) window.goatcounter.count(queue.shift());
  });

  // клики по ссылкам: контакты, Behance, кнопка «Обсудить проект»
  function linkName(href){
    if (/t\.me\//.test(href)) return 'click-telegram';
    if (/wa\.me\//.test(href)) return 'click-whatsapp';
    if (/^tel:/.test(href)) return 'click-phone';
    if (/^mailto:/.test(href)) return 'click-email';
    if (/behance\.net/.test(href)) return 'click-behance';
    if (href === '#contacts') return 'click-discuss-project';
    return null;
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]');
    if (a){ var n = linkName(a.getAttribute('href')); if (n) send(n, a.textContent.trim()); return; }
    var card = e.target.closest && e.target.closest('[data-vimeo]');
    if (card) openVideo(card);
  }, true);
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var card = e.target.closest && e.target.closest('[data-vimeo]');
    if (card) openVideo(card);
  }, true);

  // открыли ролик со звуком
  function openVideo(card){
    var vid = card.querySelector('video');
    var key = vid ? (vid.getAttribute('src') || '').split('/').pop().replace('.mp4', '') : card.getAttribute('data-vimeo');
    send('video-' + key, vid ? vid.getAttribute('aria-label') : key);
  }

  // как далеко прокрутили страницу (один раз на каждую отметку)
  var marks = [25, 50, 75, 100], sent = {};
  function onScroll(){
    var h = document.documentElement.scrollHeight - innerHeight;
    var p = h > 0 ? (scrollY / h) * 100 : 100;
    for (var i = 0; i < marks.length; i++){
      if (p >= marks[i] - 2 && !sent[marks[i]]){ sent[marks[i]] = 1; send('scroll-' + marks[i], 'Прокрутка ' + marks[i] + '%'); }
    }
  }
  addEventListener('scroll', onScroll, {passive: true});

  // сколько пробыли на странице (считается только время, когда вкладка открыта)
  var times = [[10, '10s'], [30, '30s'], [60, '1m'], [180, '3m'], [600, '10m']], seconds = 0;
  setInterval(function(){
    if (document.hidden) return;
    seconds++;
    for (var i = 0; i < times.length; i++){
      if (seconds === times[i][0]) send('time-' + times[i][1], 'На сайте ' + times[i][1]);
    }
  }, 1000);
})();
