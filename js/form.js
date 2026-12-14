const btn1 = document.querySelector('#btn1');
const btn2 = document.querySelector('#btn2');
const closeBtn = document.querySelector('#close');

const formDiv = document.querySelector('.appointment');

function openF(){
    formDiv.classList.add('active');
}
function closeF(){
    formDiv.classList.remove('active');
}

btn1.addEventListener('click',openF);
btn2.addEventListener('click',openF);
closeBtn.addEventListener('click',closeF);

const scremer = document.querySelector('.screamer');

function scr(){
    setTimeout(()=>{
        scremer.classList.add('active');
    },1000);
    setTimeout(()=>{
         scremer.classList.remove('active');
    },3000);
}

scr();