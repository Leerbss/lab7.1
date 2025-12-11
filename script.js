let button2 = document.querySelector('#btn2');
button2.addEventListener('click', addCircle);
function addCircle() {
    let newCircle = document.createElement('div');
    tsk2.appendChild(newCircle);
    newCircle.classList.add('circle');
}