const btn = document.getElementById("main-button");
const body = document.getElementById("body")
function colorChanger(){
   body.classList.toggle("body-dark");
   btn.classList.toggle("btn2")

}
function nameChange(){
    if(btn.innerText === "Dark mode"){
       return  btn.innerText = "Light mode"
    }else if( btn.innerText === "Light mode"){
        return btn.innerText = "Dark mode"
    }
    btn.classList.add("toggle")
}
btn.addEventListener("click" , nameChange)
btn.addEventListener("click" , colorChanger)