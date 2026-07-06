
const userName = document.getElementById("userName");

let storedName = window.localStorage.getItem("user-name");

userName.textContent = storedName;


// ---------------------------------

let upBtn = document.getElementById("UpBtn")


window.onscroll = function () {

    if(window.scrollY >= 600 ){
        upBtn.style.display = "block";
    
    }else{
        upBtn.style.display = "none"

    }

}

upBtn.addEventListener("click" , () => {
    window.scrollTo({
        top: 0,
        left: 0, 
        behavior: "smooth"
    })
})

// ----------------------------

let navBtnHome = document.getElementById("navBtnHome")

let navBtnJourney = document.getElementById("navBtnJourney")

let navBtnAchievements = document.getElementById("navBtnAchievements")

let navBtnPortofolio = document.getElementById("navBtnPortofolio")

let navBtnCommunity = document.getElementById("navBtnCommunity")

let AllBtn = [navBtnHome , navBtnJourney , navBtnAchievements , navBtnPortofolio , navBtnCommunity]

AllBtn.forEach((navButtons) => {

    navButtons.addEventListener("click" , (event) => {

        
        AllBtn.forEach((btn) => {
            btn.classList.remove("nav-Btn")
        })

        event.currentTarget.classList.add("nav-Btn")

        
    })
    
})

// ---------------------

// menue


