import './style.css';

const button = document.querySelector('#start-button');
const status = document.querySelector('#status');

console.log('JavaScript успешно загружен');

if (button && status) {
    button.addEventListener('click', () => {
        status.textContent = 'JavaScript работает! Кнопка нажата.';
        button.textContent = 'Проверка пройдена';
    });
} else {
    console.error('Не найдены кнопка или блок статуса');
}