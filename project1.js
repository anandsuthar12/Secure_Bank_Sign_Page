let emailBox=document.querySelector("#email");
let passBox=document.querySelector("#pass");
let signInBtn=document.querySelector("#signInBtn")

let emailErrThrow=document.createElement("style");
let passErrThrow=document.createElement("style");

let emailVal=0;
let passVal=0;

function checkEach(){
    if(emailBox.value == passBox.value && emailBox.value==""){
        emailVal=0;
        passVal=0; 
    }

    else if(passBox.value!="" && emailBox.value!=""){
        emailVal=1;
        passVal=1;
    }

    else if(emailBox.value==""){
        passVal=1;
    }

    else{
        emailVal=1;
    }
}

function emailOPT(){
    emailErrThrow.innerText=`
        #email::placeholder:{
            color:red;
        }
        
        #email{
            background-color:rgba(244, 108, 108, 0.23);
            border:2px solid red;
            box-shadow:5px 5px 5px 2px rgba(244, 108, 108, 0.23);
        }
    `;
    document.querySelector("head").append(emailErrThrow);
}

function passOPT(){
    passErrThrow.innerText=`
        #pass::placeholder:{
            color:red;
        }
        
        #pass{
            background-color:rgba(244, 108, 108, 0.23);
            border:2px solid red;
            box-shadow:5px 5px 5px 2px rgba(244, 108, 108, 0.23);
        }
    `;
    document.querySelector("head").append(passErrThrow);
}

function checkOutput(){
    checkEach();

    if(emailVal == passVal && emailVal==1){
        alert("your information get submitted👍");
    }

    else if(emailVal == passVal && emailVal==0){
        emailBox.setAttribute("placeholder","Email is compulsory");
        emailOPT();
        passBox.setAttribute("placeholder","Pass. is compulsory");
        passOPT();
    }

    else if(emailVal==0 && passVal==1){
        emailBox.setAttribute("placeholder","Email is compulsory");
        emailOPT();
    }

    else{
        passBox.setAttribute("placeholder","Pass.    is compulsory");
        passOPT();
    }
}

signInBtn.addEventListener("click",(e)=>{
    checkOutput();
    signInBtn.disabled = true;
});