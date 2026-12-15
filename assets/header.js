// Запоминает язык: после выбора RU или EN сайт больше не переключает его сам.
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('.sitehead a');
  if (!a) return;
  try { localStorage.setItem('lang', a.getAttribute('data-lang') || document.documentElement.lang); } catch (err) {}
}, true);
