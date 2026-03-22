
(function(){
  const btn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if(btn && nav){
    btn.addEventListener('click', ()=> nav.classList.toggle('open'));
  }

  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const filterInput = document.getElementById('ehrSearch');
  const filterSelect = document.getElementById('ehrFilter');
  const cards = Array.from(document.querySelectorAll('[data-ehr-card]'));
  function applyFilter(){
    if(!cards.length) return;
    const q = (filterInput?.value || '').toLowerCase().trim();
    const setting = (filterSelect?.value || 'all').toLowerCase();
    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      const tags = (card.getAttribute('data-settings') || '').toLowerCase();
      const matchQ = !q || text.includes(q);
      const matchSetting = setting === 'all' || tags.includes(setting);
      card.style.display = (matchQ && matchSetting) ? '' : 'none';
    });
  }
  filterInput?.addEventListener('input', applyFilter);
  filterSelect?.addEventListener('change', applyFilter);
})();
