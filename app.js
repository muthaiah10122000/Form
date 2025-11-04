const form=document.querySelector("#form")
const username=document.querySelector("#username")
const email=document.querySelector("#email")
const password=document.querySelector("#password")
const confirmpassword=document.querySelector("#confirmpassword")

form.addEventListener("submit",function(event){
    
    if(!validateInputs()){

        event.preventDefault();
    }
})

function validateInputs() {
    const usernameval = username.value.trim();
    const emailval = email.value.trim();
    const passwordval = password.value.trim();
    const cpasswordval = confirmpassword.value.trim();
    let success = true

    if(usernameval=="") {
        success=false
        setError(username, "Username is required")
    }
    else {setSuccess(username)}

    if(emailval=="") {
        success=false
        setError(email, "email is required")
    } 
    else if (!isValidEmailSimple(emailval)) {
        success=false
        setError(email, "Please enter a valid email")
    }
    else {setSuccess(email)}


    if (passwordval=="") {
        success=false
        setError(password, "Password is empty")

    }
    else if(passwordval.length<8) {
        success=false
        setError(password, "Password must be atleast 8 characters")
    }
    else {setSuccess(password) }

    if (cpasswordval=="") {
        success=false
        setError(confirmpassword, "Confirm password is required")
    }
    else if (cpasswordval!==passwordval) {
        success=false
        setError(confirmpassword, "Passwords should be matching")
    }
    else {setSuccess(confirmpassword)}

    return success;
}

function setError (element, message) {

    const inputgroup = element.parentElement;
    const errorelement = inputgroup.querySelector(".error")

    errorelement.innerText=message;
    inputgroup.classList.add("error")
    inputgroup.classList.remove("success")
}

function setSuccess (element) {

    const inputgroup = element.parentElement;
    const errorelement = inputgroup.querySelector(".error")

    errorelement.innerText="";
    inputgroup.classList.add("success")
    inputgroup.classList.remove("error")
}

function isValidEmailSimple(email) {
  if (typeof email !== 'string') return false;
  // basic: something@something.something (no spaces)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}