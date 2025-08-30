const form = document.querySelector(".form");

// Поля
const nameInput = form.querySelector(".form__group1__name");
const messageInput = form.querySelector(".form__group1__message");
const numberInput = form.querySelector(".form__group2__number");
const emailInput = form.querySelector(".form__group2__email");

// Кнопка и текст
const btn = form.querySelector(".form__btn");

// Создаём loader внутри кнопки, если его нет
let loader = btn.querySelector(".form__btn__loader");
if (!loader) {
  loader = document.createElement("div");
  loader.className = "form__btn__loader";
  btn.appendChild(loader);
}

// Создаём span с текстом кнопки, если его нет
let text = btn.querySelector("span");
if (!text) {
  text = document.createElement("span");
  text.textContent = "Send message";
  btn.insertBefore(text, loader);
}

let clicked = false;

// Изначально кнопка неактивна
btn.disabled = true;
btn.style.cursor = "not-allowed";
btn.style.opacity = "0.6";

// Проверка всех полей
function checkFields() {
  if (
    nameInput.value.trim() !== "" &&
    messageInput.value.trim() !== "" &&
    numberInput.value.trim() !== "" &&
    emailInput.value.trim() !== ""
  ) {
    btn.disabled = false;
    btn.style.cursor = "pointer";
    btn.style.opacity = "1";
  } else {
    btn.disabled = true;
    btn.style.cursor = "not-allowed";
  }
}

// Событие input для всех полей
[nameInput, messageInput, numberInput, emailInput].forEach(input => {
  input.addEventListener("input", checkFields);
});

// Обработчик кнопки
btn.addEventListener("click", (e) => {
  e.preventDefault();

  if (clicked || btn.disabled) return; // не работает, если уже кликнули или кнопка disabled
  clicked = true;

  // Меняем фон и цвет кнопки
  btn.style.background = "#EDEDF7";
  btn.style.color = "#323264";
  btn.style.boxShadow = "none";
  btn.style.transition = "none";

  // Скрываем текст и показываем loader
  text.style.display = "none";
  loader.style.display = "block";

  // Ждём окончания анимации
  loader.addEventListener("animationend", () => {
    loader.style.display = "none";
    text.style.display = "inline";
    text.textContent = "Sent";

    btn.style.background = "#EDEDF7";
    btn.style.color = "#323264";
    btn.disabled = true;
    btn.style.cursor = "not-allowed";
  }, { once: true });
});

loader.addEventListener("animationend", () => {
  loader.style.display = "none";
  text.style.display = "inline";
  text.textContent = "Sent";
  text.style.color = "#323264"

  // Цвет текста после анимации
  text.style.color = "#323264";

  // Опционально: фон и блокировка кнопки
  btn.style.background = "#EDEDF7";
  btn.disabled = true;
  btn.style.cursor = "not-allowed";
});