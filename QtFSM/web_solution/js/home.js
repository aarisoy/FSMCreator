var dark = true;
function toggleTheme() {
  dark = !dark;
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  var i = document.getElementById('hti');
  var l = document.getElementById('htl');
  if (i) i.textContent = dark ? '☀' : '🌙';
  if (l) l.textContent = dark ? 'Light' : 'Dark';
}
function openTool(path) { window.location.href = path; }
