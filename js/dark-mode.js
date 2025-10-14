const toggleThemeBtn = document.getElementById('toggle-theme-btn');
const colorPicker = document.getElementById('colorPicker');

toggleThemeBtn.addEventListener('click',function (){
    document.body.classList.toggle('dark');

colorPicker.addEventListener('change', function() {
    document.body.style.color = colorPicker.value;

});
