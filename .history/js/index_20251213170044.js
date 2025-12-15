var nameInput = document.getElementById("fullName")
var numberInput=document.getElementById("phoneNumber")
var emailInput=document.getElementById("emailAddress")
var addressInput=document.getElementById("address")
var locationInput=document.getElementById("location")
var locationInput=document.getElementById("location")
var locationInput=document.getElementById("location")

console.log(nameInput,numberInput,emailInput,locationInput);

productlist=[]

function addproduct() {

   var product = {

    name: nameInput.value,

    number:numberInput,

    email:emailInput,

    location:locationInput
   }
productlist.push(product)
    
}