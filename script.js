const correctAnswers = ['13', '45', '12', '16'];
const form = document.querySelector('.section-body');
const result = document.querySelector('.result');
const successText = document.querySelector('.success-text');
const btn = document.querySelector('.btn');

form.addEventListener('submit', e => {
    e.preventDefault();

    let score = 0;
    const userAnswers = [
        form.q1.value,
        form.q2.value,
        form.q3.value,
        form.q4.value,
    ];

    userAnswers.forEach((answer, index) => {
        if (answer == correctAnswers[index]) {
            score += 25;
        }
    });

    if (score == 100) {
        successText.classList.remove('d-none');
        btn.setAttribute('disabled', '');
    }
    result.classList.remove('d-none');
    result.querySelector('span').textContent = `${score}%`;
})