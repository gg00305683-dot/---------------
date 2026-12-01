const button = document.querySelector('.btn');

function ndt(i) {

    if (i < 0 || i > 150 || isNaN(i)) {
        alert("Возраст веден не верно");

    }
    else if (i < 18) {
        alert ("Малыш тебе сюда рано");
    }
    else if (i >= 18) {
        alert ("Пройдите регистрацию");
        window.location.href = "index2.HTML";
    }

}

button.addEventListener('click', () => {
    ndt(Number(prompt("Введите число")));
});