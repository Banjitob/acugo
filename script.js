let getAccount = document.getElementById("openAccount")
let signup = document.getElementById("signup")
let login = document.getElementById("login")
let accountbox = document.getElementById("account")
let quitaccount = document.getElementById("quitaccount")
let quitaccountlogin = document.getElementById("quitaccountlogin")
let openlogin = document.getElementById("openlogin")
let opensignup = document.getElementById("opensignup")

getAccount.addEventListener("click", ()=>{
    accountbox.style.display = "flex"
});
quitaccount.addEventListener("click", ()=>{
    accountbox.style.display = "none"
})
quitaccountlogin.addEventListener("click", ()=>{
    accountbox.style.display = "none"
})
openlogin.addEventListener("click", ()=>{
    login.style.display = "flex"
    signup.style.display = "none"
})
opensignup.addEventListener("click", ()=>{
    signup.style.display = "flex"
    login.style.display = "none"
})