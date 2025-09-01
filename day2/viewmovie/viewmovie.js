let moviecontainer=document.getElementById("moviecontainer")
 async function productlist(){
    try{

        let Movie= await fetch("http://localhost:3000/movies")
        let actualData= await Movie.json()
        console.log(actualData)
        actualData.forEach(makecard)

    }catch(error){

        console.log(error)

    }
}

productlist()

function makecard(ele){
    let div=document.createElement("div")
    div.setAttribute("class","productstyle")

    let title=document.createElement("h3")
    title.setAttribute("class","title")
    title.innerText = ele.title

    let director=document.createElement("p")
    director.setAttribute("class","directorstyle")
    director.innerText = `Director : ${ele.director}`

    let rating=document.createElement("p")
    rating.setAttribute("class","ratingstyle")
    rating.innerText = `Rating : ${ele.rating}`

    let year=document.createElement("p")
    year.setAttribute("class","yearstyle")
    year.innerText = `Year : ${ele.year}`

    div.append(title, director, rating, year)
    moviecontainer.append(div)
}
