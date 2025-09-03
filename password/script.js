var size = 5
var password = []

function generatePassword(){

    for(var i = 0; i < size; i++){
        password[i] = (Math.floor(Math.random() * 10)).toString()
    }

}

function checkGuess(){
    var guess = document.getElementById('guess').value
    var eachNumber = []
    for(var i = 0; i < size; i++){
        eachNumber[i] = guess[i]
    }


    var txt = ""
    for(var i = 0; i < size; i++){
        if(eachNumber[i] === password[i]){
            txt += ' ✔'
        } else if(foundNumber(i,eachNumber[i])){
            txt += ' 🟨'         
        } else {
            txt += ' ❌'            
        }
    }
    console.log(eachNumber)
    console.log(txt)
}

function foundNumber(s,n){
    for(var s = 0; s < size; s++){
        if(n === password[s]){
            return true
        }
    }
}

generatePassword()