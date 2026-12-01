(() => {
  const key = 'misha_case_zolot_unlocked';
  const form=document.getElementById('suspect-form');
  const input=document.getElementById('suspect-answer');
  const feedback=document.getElementById('suspect-feedback');
  const unlocked=document.getElementById('suspect-unlocked');
  const clean=s=>String(s||'').trim().toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/\s+/g,' ');
  const accepted=new Set(['золот','золотарев','дима золот','дмитрий золотарев','дима золотарев']);
  const unlock=()=>{try{localStorage.setItem(key,'1');}catch(e){} unlocked.hidden=false;form.hidden=true;};
  try{if(localStorage.getItem(key)==='1') unlock();}catch(e){}
  form?.addEventListener('submit',e=>{
    e.preventDefault();
    const value=clean(input.value);
    if(accepted.has(value)){feedback.textContent='';unlock();unlocked.scrollIntoView({behavior:'smooth',block:'nearest'});}
    else{feedback.textContent='НЕВЕРНО. Не надо исключать людей только потому, что их фотография вам не понравилась.';input.setAttribute('aria-invalid','true');}
  });
  input?.addEventListener('input',()=>{input.removeAttribute('aria-invalid');feedback.textContent='';});
})();
