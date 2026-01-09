
const cl = console.log;


const click = document.getElementById('click');
const box = document.querySelector('.box');

click.addEventListener('click', () => {
  box.classList.toggle('d-none');
    // box.classList.toggle('hide');

});
