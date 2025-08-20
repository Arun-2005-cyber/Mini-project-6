function Guvi(name, email, aadhar, type) {
    this.name = name
    this.email = email
    this.aadhar = aadhar
    this.type = type
}


// Add the method to validate the prototype

Display.prototype.validate = function (guvi) {
    console.log("validating")
    if (guvi.name.length < 2 || guvi.email.length < 5 || guvi.aadhar.length < 12)
        return false
    else {
        return true
    }
}


Display.prototype.add = function (guvi) {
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


// Clear form function
Display.prototype.clear = function () {
    let guviForm = document.getElementById("regform")
    guviForm.reset();
}

Display.prototype.show=function(type,dispalyMessage){
    let message=document.getElementById("showmessage")
    message.innerHTML=`<div class="alert alert-${type}" role="alert">
  ${dispalyMessage}
</div>`

setTimeout(function(){
    message.innerHTML=""
},3000)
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




