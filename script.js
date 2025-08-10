const container =document.querySelector('.container');
const loginBtn = document.querySelector('.toggle-login');
const registerBtn = document.querySelector('.toggle-register');
registerBtn.addEventListener('click',()=>{
    container.classList.add('active');
    console.log('work');
});
loginBtn.addEventListener('click',()=>{
    container.classList.remove('active');
});