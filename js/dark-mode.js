const toggleThemeBtn = document.getElementById('toggle-theme-btn');
const colorPicker = document.getElementById('colorPicker');

toggleThemeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');
});

// Cambia el fondo con el color elegido
colorPicker.addEventListener('input', function () {
  document.body.style.backgroundColor = this.value;
});
colorPicker.addEventListener('change', function () {
  document.body.style.backgroundColor = this.value;
});
