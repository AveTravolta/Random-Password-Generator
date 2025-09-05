function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols){

    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_-=.";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    if(length <= 0){
        return `(password length must be at least 1)`;
    }

    if(allowedChars.length === 0){
        return `(At least 1 set of characters needs to be selected)`;
    }

    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }


    return password;
}

document.getElementById("generateBtn").addEventListener("click", function(){
const passwordLength = parseInt(document.getElementById("lengthInput").value);
const includeLowercase = document.getElementById("lowerCase").checked;
const includeUppercase = document.getElementById("upperCase").checked;
const includeNumbers = document.getElementById("numbers").checked;
const includeSymbols = document.getElementById("symbols").checked;

const password = generatePassword(passwordLength, 
                                  includeLowercase, 
                                  includeUppercase, 
                                  includeNumbers, 
                                  includeSymbols);

document.getElementById("yourPassword").textContent = `Generated Password: ${password}`;

document.getElementById("resetBtn").onclick = function(){

    document.getElementById("lengthInput").value = "";

    document.getElementById("lowerCase").checked = false;
    document.getElementById("upperCase").checked = false;
    document.getElementById("numbers").checked = false;
    document.getElementById("symbols").checked = false;

    document.getElementById("yourPassword").textContent = "";
}
});
