const userButton = document.getElementById("submitBtn")

let compNum = Math.floor(Math.random() * 100)
let counter = 20;

userButton.addEventListener("click", ()=>{
    // message.textContent = `Random Number: ${compNum}`
    console.log(compNum);
    let attempts = document.getElementById("attempts")
    let message = document.getElementById("message")
    let userNum = document.getElementById("UserInput").value
    
    if(userNum.trim() === ""){
        message.textContent = "Please enter a number"
        return
    }

    counter--

    if(counter <= 0){
        message.textContent = `Out of luck, the number was ${compNum}`
    }else{
        if(userNum == compNum){
            message.textContent = `🎊Congratulations you guessed ${compNum} correctly🎊`
        }else if(userNum < compNum){
            message.textContent = `${userNum} is low`
            attempts.textContent = `${counter} attempts remaining`
        }else if(userNum > compNum){
            message.textContent = `${userNum} is too high`
            attempts.textContent = `${counter} attempts remaining`
        }
    }
    
    // if(counter != 0){
    //     if(userNum == compNum){
    //         message.textContent = `🎊Congratulations ${userNum} is the correct number🎊`
    //     }
    //     if(userNum > compNum){
    //         message.textContent = `${userNum} is too high`
    //         attempts.textContent = `attempts: ${counter}`
    //     }else{
    //         message.textContent = `${userNum} is too low`
    //         attempts.textContent = `attempts: ${counter}`
    //     }
    // }else if(counter == 0){
    //     message.textContent = `You have run out of attempts`
    //     attempts.textContent = `attempts: ${counter}`
    // }
})