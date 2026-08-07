function createCard(title ,cName ,views, monthsOld, duration, thumbnail){
    let viewstr
    if(views < 10000){
        let viewstr = views/1000 + "k";
    } if(views > 10000){
        let viewstr = views/1000000 + "M";
    }
    else{
        viewstr = views/1000 + "K"

    }
    let html = ` <div class="container">
        <div class="card">
            <div class="image">
                <img src="${thumbnail}"
                alt = "">
                <div class="capsule">${duration}</div>
            </div>
                <div class="text">
                <h1> ${title}</h1>
                    
                    <p>${cName} .${viewstr}views . ${monthsOld}months ago</p>
                </div>
            
        </div>
    </div>`
    document.querySelector(".container").innerHTML = document.querySelector(".container").innerHTML + html
}
createCard("introduction to Backend | Sigma Web Dev video #2 ", "CodeWithHarry",560000,7, "31:22","https://hatrabbits.com/wp-content/uploads/2017/01/random.jpg")
