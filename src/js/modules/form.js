import { qsa } from './utils.js';

export function initForms() {
  qsa('input[type="tel"]').forEach((inp) => {
    inp.addEventListener('input', () => { inp.value = maskPhone(inp.value); });
  });
  qsa('form[data-book]').forEach((f) => {
    f.addEventListener('submit', (e) => { e.preventDefault(); showSuccess(f); });
  });
}

function maskPhone(v) {
  let d = v.replace(/\D/g, '');
  if (d.startsWith('8')) d = '7' + d.slice(1);
  if (!d.startsWith('7')) d = '7' + d;
  d = d.slice(0, 11);
  let out = '+7';
  if (d.length > 1) out += ' (' + d.slice(1, 4);
  if (d.length >= 5) out += ') ' + d.slice(4, 7);
  if (d.length >= 8) out += '-' + d.slice(7, 9);
  if (d.length >= 10) out += '-' + d.slice(9, 11);
  return out;
}

function showSuccess(form) {
  const wrap = form.parentElement;
  const ok = document.createElement('div');
  ok.className = 'form__ok';
  ok.setAttribute('role', 'status');
  ok.innerHTML =
    '<h3>Спасибо!</h3><p>Заявка отправлена. Администратор свяжется с вами в ближайшее время и подберёт удобное время приёма.</p>';
  form.replaceWith(ok);
}
