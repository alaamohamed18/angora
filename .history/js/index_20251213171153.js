var nameInput = document.getElementById("fullName")
var numberInput=document.getElementById("phoneNumber")
var emailInput=document.getElementById("emailAddress")
var addressInput=document.getElementById("address")
var groupInput=document.getElementById("contactGroup")
var notesInput=document.getElementById("notes")



productlist=[]

function addproduct() {

   var product = {

    name: nameInput.value,

    number:numberInput.value,

    email:emailInput.value,

    address:addressInput.value,

    group:groupInput.value,

    notes:notesInput.value

   };
   console.log(product);
   clearproduct()

productlist.push(product)
    
}

function clearproduct(){
     nameInput.value=null
     numberInput.value=null
     emailInput.value=null
     addressInput.value=null
     groupInput.value=null
     nameInput.value=null
     notesInput.value=null

}