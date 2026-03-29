const toggleBtn = document.getElementById('theme-toggle');
 

function syncLabel() {
  const current = document.documentElement.getAttribute('data-theme');
  toggleBtn.textContent = current === 'dark' ? '☀ Light' : '☾ Dark';
}
 
syncLabel();
 
toggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  syncLabel();
});