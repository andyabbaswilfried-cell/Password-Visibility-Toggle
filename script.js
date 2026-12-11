const eye =document.getElementById("toggle-password");
const passwordField= document.getElementById("password");
const pStatus =document.getElementById("status")
eye.addEventListener("click",()=>{
    if (passwordField.type==="password"){
        passwordField.type="text"
       eye.textContent="👁️"
       pStatus.textContent="Password is visible"
       eye.setAttribute("aria-label","Hide password")

    }else {
        passwordField.type="password"
        eye.textContent="🙈"
        pStatus.textContent="Password is hidden"
        eye.setAttribute("aria-label","Show password")
         
       
    }
})