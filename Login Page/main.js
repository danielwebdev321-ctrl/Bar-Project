
const userInput = document.getElementById("name");
const submit = document.getElementById("submit");

const Users = {
    "Teacher" : "ibrahim abdalazim",
    "StudentOne" : "abdalrhman hisham elasy",
    "StudentTow" : "mohamed elsayed khalaf",
    "StudentThree" : "rodaina"
}

submit.addEventListener("click", () => {

    if(userInput !== ""){

        if(userInput.value === Users.Teacher || Users.StudentOne || Users.StudentTow || Users.StudentThree){
            window.localStorage.setItem("user-name", userInput.value);
            window.location.href = "/Template one/index.html";
        }else{
            let Warning = document.createElement("span")
            Warning.textContent = "You Are Not Admin, Please Subscribe With Start Earlier Academy To Enter The Platform"
            Warning.style.fontSize = 12 + "px"
            Warning.style.fontWeight = "bold"
            Warning.style.fontFamily = "sans-serif"
            Warning.style.color = "red"
            Warning.classList.add("warning")  // هنضيفه في الاخر
            document.body.appendChild(Warning)
        }
        
    }

});


// موعد أول سيشن
let sessionDate = new Date("2026-06-20 18:00:00");

function updateCountdown() {

    const now = new Date();

    // لو السيشن خلصت
    while (now >= sessionDate) {
        sessionDate.setDate(sessionDate.getDate() + 7);
    }

    const diff = sessionDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );
    const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
}

updateCountdown();
setInterval(updateCountdown, 1000);