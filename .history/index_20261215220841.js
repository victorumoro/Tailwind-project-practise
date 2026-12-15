const menuBar = document.getElementById('menu-bar');
const navLinks = document.getElementById('nav-links');

 menuBar.addEventListener('click', ()=>{
 navLinks.classList.toggle('hidden');
 });

 const registrationForm =document.getElementById('reg-form');

 registrationForm.addEventListen('submit', async (e)=>{
    e.preventDefault();
    const name =document.getElementById('name');
 const email =document.getElementById('email');
 const password =document.getElementById('password');
 const confirmPassword =document.getElementById('confirm-password');
    try{
    const response = await fetch('');
    method: "POST";
    headers:{
        "content-Type"; "application/json"
    };
    body: JSON.stringify({
        name: name,
        email: email,

    })
    }catch{}
 });

 const name =document.getElementById('name');
 const email =document.getElementById('email');
 const password =document.getElementById('password');
 const confirmPassword =document.getElementById('confirm-password');
 
 