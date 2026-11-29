function seePassword(){
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");

    if(password.type === "password"){
        password.type = "text";
        confirmPassword.type = "text";
    }
    else{
        password.type = "password";
        comnfirmPassword.type = "password";
    }
}

function seePassword2(){
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");

    if (password.type == "password" && confirmPassword.type == "password") {
    password.type = "text";
    confirmPassword.type = "text";
} else {
    password.type = "password";
    confirmPassword.type = "password";
}
}

