/* Mode gelap/terang. Dimuat di <head> supaya tidak berkedip saat halaman dibuka. */
(function () {
  var d = document.documentElement, t;
  d.classList.add('js');
  try { t = localStorage.getItem('osis-theme'); } catch (e) {}
  if (!t) t = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  d.dataset.theme = t;
  window.OSISTheme = {
    toggle: function () {
      var n = d.dataset.theme === 'dark' ? 'light' : 'dark';
      d.classList.add('theming'); d.dataset.theme = n;
      try { localStorage.setItem('osis-theme', n); } catch (e) {}
      var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = n === 'dark' ? '#0e0e0c' : '#f7f5ec';
      setTimeout(function () { d.classList.remove('theming'); }, 500);
    }
  };
})();
