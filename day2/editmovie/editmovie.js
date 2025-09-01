let idbtn=document.getElementById("idbtn")
idbtn.addEventListener("click",getDetail)

let dataId=document.getElementById("dataId")
let EditForm=document.getElementById("EditForm")
EditForm.addEventListener("submit",EditFormData)

 async function getDetail(){
 try{
    let data= await fetch(`http://localhost:3000/movies/${dataId.value}`)
    let actualData= await data.json()
        EditForm.title.value=actualData.title
        EditForm.director.value=actualData.director
        EditForm.rating.value=actualData.rating
        EditForm.year.value=actualData.year
}catch(err){
            console.log("Error fetching data", err)
}
}


async function EditFormData(e){
    e.preventDefault();
let title = EditForm.title.value
let director = EditForm.director.value
let rating = EditForm.rating.value
let year = EditForm.year.value

    let data = { title, director, rating, year }

    await fetch(`http://localhost:3000/movies/${dataId.value}`,{
        method:"PATCH",
        body:JSON.stringify(data),
        headers:{
            "Content-Type":"application/json"
        }
    })


} 