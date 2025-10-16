document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedback-form');
  const pageWrap = document.getElementById('page-wrap');
  const comments = document.getElementById('comments');
  const commentsCounter = document.getElementById('comments-counter');
  const tooltip = document.getElementById('tooltip');
  const display = document.getElementById('feedback-display');

  const NAME_MIN = 2, COMMENT_MIN = 10, COMMENT_MAX = 250;
  const msgFor = id => form.querySelector(`.msg[data-for="${id}"]`);

  function updateCommentCount(){
    const len = comments.value.length;
    if(len>COMMENT_MAX) comments.value = comments.value.slice(0,COMMENT_MAX);
    commentsCounter.textContent = `${comments.value.length}/${COMMENT_MAX}`;
  }
  updateCommentCount();

   form.addEventListener('input', e=>{
    if(e.target.id==='comments') updateCommentCount();
  });

  form.addEventListener('mouseover', e=>{
    const el = e.target.closest('input,textarea');
    if(!el) return;
    const tip = el.getAttribute('data-tooltip');
    if(!tip) return;
    tooltip.textContent = tip;
    tooltip.hidden = false;
    const r = el.getBoundingClientRect();
    tooltip.style.left = `${r.left + r.width/2}px`;
    tooltip.style.top = `${r.top + window.scrollY}px`;
  });
  form.addEventListener('mouseout', ()=> tooltip.hidden = true);
  document.addEventListener('click', ()=> tooltip.hidden = true);
  form.addEventListener('click', e=> e.stopPropagation());

  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const clearMsgs = () => ['name','email','comments'].forEach(i=>msgFor(i).textContent='');

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const name=form.name.value.trim(),email=form.email.value.trim(),text=form.comments.value.trim();
    clearMsgs();
    let ok=true;
    if(name.length<NAME_MIN){msgFor('name').textContent=`Name needs ${NAME_MIN}+ chars`;ok=false;}
    if(!isEmail(email)){msgFor('email').textContent='Invalid email';ok=false;}
    if(text.length<COMMENT_MIN){msgFor('comments').textContent=`Min ${COMMENT_MIN} chars`;ok=false;}
    if(!ok) return;

    const entry=document.createElement('div');
    entry.className='entry';
    entry.innerHTML=`
      <div class="meta"><span class="name">${esc(name)}</span> • <span>${new Date().toLocaleString()}</span></div>
      <div class="text">${esc(text)}</div>`;
    display.prepend(entry);

    msgFor('comments').style.color='#065f46';
    msgFor('comments').textContent='Thanks! Your feedback was added.';
    setTimeout(()=>{msgFor('comments').textContent='';msgFor('comments').style.color='';},1500);

    form.reset(); updateCommentCount();
  });

  const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
});