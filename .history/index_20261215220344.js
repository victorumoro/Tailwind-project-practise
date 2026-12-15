const menuBar = document.getElementById('menu-bar');
const navLinks = document.getElementById('nav-links');

 menuBar.addEventListener('click', ()=>{
 navLinks.classList.toggle('hidden');
 });

 const registrationForm =document.getElementById('reg-form');

 registrationForm.addEventListen('submit', async (e)=>{
    e.preventDefault();
    try{
    const response = await fetch('');
    method: "POST";
    headers:{
        "content-Type"; "application/json"
    };
    body: JSON.stringify({
        name: name.value;
        email: email.value;
        
    })
    }catch{}
 })
 
 