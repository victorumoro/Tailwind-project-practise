const menuBar = document.getElementById('menu-bar');
const navLinks = document.getElementById('nav-links');

 menuBar.addEventListener('click', ()=>{
 navLinks.classList.toggle('hidden');
 });

 const registrationForm =document.getElementById('reg-form');

 registrationForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const name =document.getElementById('name').value;
    const email =document.getElementById('email').value;
    const password =document.getElementById('password').value;
    const confirmPassword =document.getElementById('confirm-password').value;
    try{
        throw new Error("something went wrong");
        
    const response = await fetch('');
    method: "POST";
    headers:{
        "Content-Type"; "application/json"
    };
    body: JSON.stringify({
        name: name,
        email: email,
        password: password,
        confirmPassword: confirmPassword
    });
    }catch{
        if(error){
            console.log("error loading your request");
            
        }
    }
 });
 
 