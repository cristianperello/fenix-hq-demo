
function showTab(id){
  document.querySelectorAll('.tabbtn').forEach(b=>b.classList.toggle('active', b.dataset.tab===id));
  document.querySelectorAll('.tabcontent').forEach(s=>s.classList.toggle('show', s.id===id));
  if(id==='biblioteca'){ location.hash = '#biblioteca'; }
}
document.getElementById('y').textContent = new Date().getFullYear();
