const teclasNuméricas = [...window.document.querySelectorAll('.numeros')];
const teclasOperações = [...window.document.querySelectorAll('.operacao')];
const teclaResultado = window.document.querySelector('.res');
const display = window.document.querySelector('.display');
const telcaLigar = window.document.querySelector('#ligar');
const teclaLimpar = window.document.querySelector('#limpar');

teclasNuméricas.map((el) => {
  el.addEventListener('click', (event) => {
    display.innerHTML += event.target.innerHTML;
  });
});

teclasOperações.map((el) => {
  el.addEventListener('click', (event) => {
    display.innerHTML += event.target.innerHTML;
  });
});

teclaLimpar.addEventListener('click', (event) => {
  display.innerHTML = '0';
});