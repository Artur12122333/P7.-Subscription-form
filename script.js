document.getElementById('subscribeForm').addEventListener('submit', function(e) {
  e.preventDefault(); // не перезавантажує сторінку

  const emailInput = document.getElementById('email');
  const errorMsg = document.getElementById('errorMsg');
  const dialog = document.getElementById('successDialog');
  const successMessage = document.getElementById('successMessage');
  const email = emailInput.value.trim();

  // Регулярний вираз для перевірки email
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

  // Перевірка
  if (!emailRegex.test(email)) {
    errorMsg.textContent = 'Некоректний формат email!';
    return;
  }

  // Якщо валідація успішна
  errorMsg.textContent = '';
  document.getElementById('subscribeForm').style.display = 'none';

  // Показуємо діалог
  successMessage.textContent = `Дякуємо! Ви підписалися на розсилку: ${email}`;
  dialog.showModal();

  // Кнопка для закриття діалогу
  document.getElementById('closeDialog').addEventListener('click', () => {
    dialog.close();
    location.reload(); // перезавантажує сторінку після закриття
  });
});
