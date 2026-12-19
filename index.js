const menuBar = document.getElementById('menu-bar');
const navLinks = document.getElementById('nav-links');

 menuBar.addEventListener('click', ()=>{
 navLinks.classList.toggle('hidden');
 });

 const registrationForm =document.getElementById('reg-form');

 registrationForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const name =document.getElementById('name').value.trim();
    const email =document.getElementById('email').value.trim();
    const password =document.getElementById('password').value.trim();
    const confirmPassword =document.getElementById('confirm-password').value;
    const message =document.getElementById('message')
    const hasSpecial =/[@#$%^&*!~`]/.test(password)
    try{
        if(!name || !email || !password || !confirmPassword){
            message.style.color ="red";
            message.textContent ="please enter your complete details";
            return;
        }else if(password.length < 7 ||!hasSpecial){
            message.style.color ="blue";
            message.textContent="password must be seven character and include a special character";
            return;
        }else if(password !== confirmPassword){
        message.style.color ="red";
        message.textContent = "password not match";
        return;
        }

       const response = await fetch('http://localhost:5500/register',{
       method: "POST",
       headers:{
       "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: name,
        email: email,
        password: password,
        confirmPassword: confirmPassword
    })
    });
    
    if(!response.ok){
        throw new Error("registration request failed");
        
    }
    message.style.color = "green";
    message.textContent ="successfully completed your registration"
    
}catch(error){
            console.log(error.message);  
        }
 });
 
 