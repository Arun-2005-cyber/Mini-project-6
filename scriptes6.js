class Guvi{
    constructor(name, email, aadhar, type) {
    this.name = name
    this.email = email
    this.aadhar = aadhar
    this.type = type
}
}

class Display{
add(guvi){
let tableBody;
tableBody = document.getElementById("tableBody")
    let uilist = `<tr>
    <td>${guvi.name}</td>
    <td>${guvi.email}</td>
    <td>${guvi.aadhar}</td>
    <td>${guvi.type}</td>
   </tr>
    `

    tableBody.innerHTML += uilist
}

validate(guvi){
     console.log("validating")
    if (guvi.name.length < 2 || guvi.email.length < 5 || guvi.aadhar.length < 12)
        return false
    else {
        return true
    }
}
clear(){
     let guviForm = document.getElementById("regform")
    guviForm.reset();
}


show(type,dispalyMessage){
    let message=document.getElementById("showmessage")
    message.innerHTML=`<div class="alert alert-${type}" role="alert">
  ${dispalyMessage}
</div>`

setTimeout(function(){
    message.innerHTML=""
},3000)
}
}
    

// Main Function

let guviForm = document.getElementById("regform")
guviForm.addEventListener('submit', guviFormSubmit)

function guviFormSubmit(e) {
    let name = document.getElementById("name").value
    let email = document.getElementById("email").value
    let aadhar = document.getElementById("aadhar").value
    let male = document.getElementById("male")
    let female = document.getElementById("female")


    


    let type;
    if (male.checked) {
        type = male.value
    }
    else {
        type = female.value
    }


    let data = new Guvi(name, email, aadhar, type);
    let display = new Display();

    if (display.validate(data)) {
        display.add(data);
        display.clear();
        display.show('primary', "Your Registration is Success")

    }
    else {
        display.show('danger', "Your Registration id Failed,Please fill out the form properly...")
        display.clear();
    }
    e.preventDefault()
}


// Search Functionality

let searchForm=document.querySelector('form[role="search"]')
searchForm.addEventListener('submit',function(e){
    e.preventDefault()
    let searchInput=document.querySelector('input[type="search"]').value.toLowerCase()
    let tableRows=document.querySelectorAll('#tableBody tr')

    tableRows.forEach(row=>{
let rowText=row.innerText.toLowerCase();
if(rowText.includes(searchInput)){
    row.style.display='';
}
else{
    row.style.display='none'
}
    })
})