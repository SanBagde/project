let form=document.getElementById("form")
form.addEventListener("submit",getDetail)
let arr=[]
function getDetail(e){
    e.preventDefault()
    let title=form.title.value
    let director=form.director.value
    let rating=form.rating.value
    let year=form.year.value

    let data={title,director,rating,year}

postData(data)

form.reset()
}

async function postData(data){
        
    try{
        await fetch("http://localhost:3000/movies",{
            method:"POST",
            body:JSON.stringify(data),
           headers:{
            "Content-Type":"application/json"
           }

        })

    }catch{
        console.log("error")
    }
}

