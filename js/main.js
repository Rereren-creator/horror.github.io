const open = document.querySelector('#menu-open');
const close = document.querySelector('#menu-close');
const header = document.querySelector('header');

open.addEventListener('click',() => {
    header.classList.add('active');
})

close.addEventListener('click',() => {
    header.classList.remove('active');
})