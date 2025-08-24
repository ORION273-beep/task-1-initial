import getRandomColor from '../src/utils.js';

 export default function initApp() {
    // 1. Создаем элемент <button>
    const btn = document.createElement('button');
    btn.textContent = 'Изменить цвет страницы';
    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
      const color = getRandomColor(); // получить цвет
      document.body.style.backgroundColor = color; // применить к фону
    }); 
}