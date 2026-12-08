const form = document.getElementById('registerForm');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;

    const email = document.getElementById('email').value;

    const password = document.getElementById('password').value;

    document.getElementById('message');

    if (password.length < 8) {
        message.textContent = 'Пароль должен быть не менее 8 символов.';
        return;
    }

    message.textContent = 'Регистрация прошла успешно!';

    console.log('Username:', username);

    setTimeout(function() {
        window.location.href = 'indexe.HTML';
    }, 1000);

});