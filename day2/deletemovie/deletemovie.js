let deleteId=document.getElementById("deleteId")
let deletebtn=document.getElementById("deletebtn")
deletebtn.addEventListener("click",deleteproduct)

 async function deleteproduct(){
    let id=deleteId.value
    try{
        await fetch (`http://localhost:3000/movies/${id}`,{
            method:"DELETE"
        })
        alert("Your Product has been deleted")
    }catch {
        alert("something went wrong !")
    }
}