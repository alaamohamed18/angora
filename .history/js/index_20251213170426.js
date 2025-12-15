var nameInput = document.getElementById("fullName")
var numberInput=document.getElementById("phoneNumber")
var emailInput=document.getElementById("emailAddress")
var addressInput=document.getElementById("address")
var groupInput=document.getElementById("contactGroup")
var notesInput=document.getElementById("notes")

console.log(nameInput,numberInput,emailInput,addressInput,groupInput,notesInput);

productlist=[]

function addproduct() {

   var product = {

    name: nameInput.value,

    number:numberInput.value,

    email:emailInput.value,

    address:addressInput.value,

    group:groupInput.value,

    notesInput:notesInput.value

   }
productlist.push(product)
    
}