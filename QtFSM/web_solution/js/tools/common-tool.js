var dark = true;
function toggleTheme() {
  dark = !dark;
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  var i = document.getElementById('ti');
  var l = document.getElementById('tl');
  if (i) i.textContent = dark ? '☀' : '🌙';
  if (l) l.textContent = dark ? 'Light' : 'Dark';
}
function saveSvgAsPng(svgId, fileName) {
  var svg = document.getElementById(svgId);
  if (!svg) return;
  var xml = new XMLSerializer().serializeToString(svg);
  var img = new Image();
  img.onload = function() {
    var canvas = document.createElement('canvas');
    var rect = svg.getBoundingClientRect();
    canvas.width = Math.max(1200, Math.floor(rect.width));
    canvas.height = Math.max(700, Math.floor(rect.height));
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg') || '#0f1319';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    var link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
}
