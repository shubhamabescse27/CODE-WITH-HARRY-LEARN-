console.log("Harry")
// let boxes = document.getElementsByClass("box")
// console.log(boxes)
// boxes[2].style.backgroundColor = "red"

//document.getElementById("red box").style.backgroundColor = "red"
document.querySelector(".box").style.backgroundColor = "green"
console.log(document.querySelectorAll(".box"))
document.querySelectorAll(".box").forEach( e =>{
    e.style.backgroundColor = "green";
})