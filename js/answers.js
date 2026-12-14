const anwers = [
    {
        'question':'Можно ли забронировать квест по телефону?',
        'answer':'Да, позвоните нам по нашему номеру, и администратор поможет с выбором и бронированием.'
    },
    {
        'question':'Можно ли взять с собой телефон?',
        'answer':'На всех квестах телефоны сдаются в локер. Фотосъёмка во время игры запрещена.'
    },
    {
        'question':'Что если мне станет плохо во время игры?',
        'answer':'Немедленно скажите «Стоп» — игра будет остановлена, администратор окажет помощь.'
    },
    {
        'question':'Какая предоплата требуется?',
        'answer':'Для бронирования требуется полная оплата или предоплата 50%'
    },
]

const questions_div = document.querySelector('.questions');

let questions_html = ``;

for (let i = 0; i < anwers.length; i++){
    questions_html+=`<div class="question">
                    <div class="title">${anwers[i]['question']}<span class="material-icons-sharp">add</span></div>
                    <div class="answer">${anwers[i]['answer']}</div>
                </div>`
}

questions_div.innerHTML = questions_html;

const questions = document.querySelectorAll('.question');

questions.forEach(question => {
    question.addEventListener('click', () => {
        question.classList.toggle('active');

        const icon = question.querySelector('.material-icons-sharp');

        if (question.classList.contains('active')) {
            icon.textContent = 'remove';
        } else {
            icon.textContent = 'add';
        }
    });
});