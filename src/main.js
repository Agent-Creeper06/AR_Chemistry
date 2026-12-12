import './style.css';

const button = document.querySelector('#start-button');
const status = document.querySelector('#status');

console.log('main.js loaded');

if (button && status) {
    button.addEventListener('click', () => {
        status.textContent = 'JavaScript \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442! \u041a\u043d\u043e\u043f\u043a\u0430 \u043d\u0430\u0436\u0430\u0442\u0430.';
        button.textContent = '\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u0430';
    });
} else {
    console.error('Button or status element not found');
}