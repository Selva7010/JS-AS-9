
//       declaration part

const nameInput=document.getElementById("name")
const phoneInput=document.getElementById("phone")
const form=document.querySelector(".form-input")
const output=document.getElementById("output-control")

//      Adding API Link

const API="https://6889afa84c55d5c739531aef.mockapi.io/Phonebook"

//      Getting data from API Function

async function uploaddata(){
    const response=await fetch(API)
    const data=await response.json()

    output.innerHTML=''
    data.forEach((phonedata)=>{
        const newdata=document.createElement("div")
        newdata.setAttribute("class","row p-3 d-flex align-items-center")
        newdata.innerHTML= `<h5 class="col-5">${phonedata.name}</h5>
                            <h5 class="col-5">${phonedata.phone}</h5>
                            <h4 class="col-2 d-flex justify-content-center align-items-center" onclick="del(${phonedata.id})"><a class="col-2 cancelbtn"><i class="bi bi-x-lg"></i></a></h4>`
        output.appendChild(newdata)
    })
}

//        Adding inputs and Stored to API

form.addEventListener("submit", async(event)=>{
    event.preventDefault()
    const newcontact={
        name:nameInput.value,
        phone:phoneInput.value,
    }

    await fetch(API, {
        method:'POST',
        headers:{'Content-Type':'Application/JSON'},
        body:JSON.stringify(newcontact)
    })
    nameInput.value=''
    phoneInput.value=''
    uploaddata()
})

//     Deleting Function from API and Display

async function del(id){
    await fetch(`${API}/${id}`,{
        method:'DELETE'
    })
    uploaddata()
}

uploaddata()


