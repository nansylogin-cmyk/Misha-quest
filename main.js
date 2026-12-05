(() => {
  const dialog=document.getElementById('lightbox');
  const image=document.getElementById('lightbox-image');
  document.addEventListener('click',e=>{
    const open=e.target.closest('[data-lightbox]');
    if(open&&dialog){image.src=open.getAttribute('data-lightbox');image.alt=open.getAttribute('data-alt')||'';dialog.showModal();}
  });
  document.getElementById('lightbox-close')?.addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  const slot=document.getElementById('barcode-slot');
  if(!slot)return;
  const fallback=slot.innerHTML;
  const showBarcode=src=>{
    slot.innerHTML='';
    const button=document.createElement('button');button.className='barcode-button';button.type='button';button.setAttribute('aria-label','Увеличить штрихкод');
    const img=document.createElement('img');img.src=src;img.alt='Штрихкод Ozon для получения посылки';
    button.appendChild(img);slot.appendChild(button);
    button.addEventListener('click',()=>{if(dialog){image.src=src;image.alt='Штрихкод Ozon';dialog.showModal();}});
    img.addEventListener('error',()=>slot.innerHTML=fallback);
  };
  // Локальная временная подстановка видна только в этом браузере.
  try{const local=localStorage.getItem('misha_ozon_preview');if(local){showBarcode(local);return;}}catch(e){}
  // Постоянный вариант: заменить файл assets/ozon-barcode.jpeg на актуальный скриншот.
  const permanent='assets/ozon-barcode.jpeg?v=1';
  const test=new Image();test.onload=()=>showBarcode(permanent);test.onerror=()=>slot.innerHTML=fallback;test.src=permanent;
})();
