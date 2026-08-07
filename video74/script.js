let button = document.getElementById("btn")

button.addEventListener("click", ()=>{
    document.querySelector(".box").innerHTML = "<b> Yayy you were clicked</b> Enjoy your click!"
})
button.addEventListener(" contexmenu", ()=>{
    alert("Dont hack us Right click please")
})
document.addEventListener("keydown",(e)=>{
    console.log(e.key, e.keyCode)
})
