
(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.global-nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  const year = document.querySelector('[data-year]');
  if(year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-archive-form]').forEach(form => {
    const input = form.querySelector('input[name="key"]');
    const message = form.querySelector('[data-message]');
    const target = document.querySelector('#archive-records');
    const normalize = s => (s || '').replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0)-0xFEE0)).replace(/[：:・\s]/g,'').toLowerCase();
    const openArchive = () => {
      if(target){ target.classList.add('is-open'); target.removeAttribute('aria-hidden'); }
      if(message){ message.textContent = '資料閲覧モードを開始しました。'; message.style.color = '#2e6c70'; }
      try{ localStorage.setItem('sh_archive_open','1'); }catch(e){}
    };
    try{ if(localStorage.getItem('sh_archive_open')==='1') openArchive(); }catch(e){}
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const value = normalize(input.value);
      const ok = ['1640','１６４０','一六四〇','しじゅうろくじゅう','止まった時刻'].includes(value) || value === '16時40分'.replace(/[：:・\s]/g,'');
      if(ok){ openArchive(); }
      else{
        if(message){ message.textContent = '閲覧キーが一致しません。館内掲示をご確認ください。'; message.style.color = '#7a2c2c'; }
      }
    });
  });

  const logButton = document.querySelector('[data-log-toggle]');
  if(logButton){
    logButton.addEventListener('click', () => {
      const panel = document.querySelector('#late-log');
      if(panel){ panel.classList.toggle('is-open'); }
    });
  }

  const query = new URLSearchParams(location.search);
  if(query.get('after') === 'bell'){
    document.querySelectorAll('[data-after-bell]').forEach(el => el.classList.add('is-open'));
  }
})();
