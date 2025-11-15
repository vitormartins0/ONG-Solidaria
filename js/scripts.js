// scripts.js - menu hamburger, dropdown, form validation, modal demo

document.addEventListener('DOMContentLoaded', () => {
  // Mobile hamburger toggle (for header nav)
  const hamb = document.getElementById('hambtn');
  if(hamb){
    hamb.addEventListener('click', () => {
      const nav = document.querySelector('.nav ul') || document.querySelector('.nav');
      if(!nav) return;
      if(getComputedStyle(nav).display === 'flex' || nav.style.display === 'flex'){
        nav.style.display = 'none';
      } else {
        nav.style.display = 'flex';
        if(window.innerWidth <= 640) nav.style.flexDirection = 'column';
      }
    });
  }

  // Dropdown toggle for small screens
  document.querySelectorAll('.dropdown > a').forEach(a=>{
    a.addEventListener('click', (e)=>{
      if(window.innerWidth <= 900){
        e.preventDefault();
        const sub = a.nextElementSibling;
        if(sub) sub.style.display = sub.style.display === 'block' ? 'none' : 'block';
      }
    });
  });

  // Modal open/close
  document.querySelectorAll('[data-modal-open]').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const id = btn.getAttribute('data-modal-open');
      const modal = document.getElementById(id);
      if(modal) modal.classList.add('show');
      const backdrop = document.querySelector('.modal-backdrop');
      if(backdrop) backdrop.style.display = 'flex';
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      document.querySelectorAll('.modal').forEach(m=>m.classList.remove('show'));
      const backdrop = document.querySelector('.modal-backdrop');
      if(backdrop) backdrop.style.display = 'none';
    });
  });

  // Basic form validation and visuals
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
      // prevent default for demo; in production send to backend
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('input,textarea,select').forEach(el => {
        el.classList.remove('is-invalid', 'is-valid');
        if(el.hasAttribute('required') && !el.value.trim()){
          el.classList.add('is-invalid'); valid = false;
        } else {
          el.classList.add('is-valid');
        }
      });
      // show feedback
      const backdrop = document.querySelector('.modal-backdrop');
      const successModal = document.getElementById('successModal');
      if(valid && successModal){
        successModal.classList.add('show');
        if(backdrop) backdrop.style.display = 'flex';
        form.reset();
      } else {
        // focus first invalid
        const firstInvalid = form.querySelector('.is-invalid');
        if(firstInvalid) firstInvalid.focus();
      }
    });
  });

  // Input masks lightweight (CPF, phone, CEP) - minimal approach
  function setMask(el, mask) {
    el.addEventListener('input', () => {
      let v = el.value.replace(/\D/g, '');
      let i = 0;
      el.value = mask.replace(/#/g, _ => v[i++] || '');
    });
  }
  const cpf = document.getElementById('cpf');
  if(cpf) setMask(cpf, '###.###.###-##');
  const telefone = document.getElementById('telefone');
  if(telefone) setMask(telefone, '(##) #####-####');
  const cep = document.getElementById('cep');
  if(cep) setMask(cep, '#####-###');
});
