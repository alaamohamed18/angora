var nameInput = document.getElementById("fullName")
var numberInput=document.getElementById("phoneNumber")
var emailInput=document.getElementById("emailAddress")
var addressInput=document.getElementById("address")
var groupInput=document.getElementById("contactGroup")
var notesInput=document.getElementById("notes")
var userlist=[]

function adduser() {

   var user = {
    name: nameInput.value,
    number:numberInput.value,
    email:emailInput.value,
    address:addressInput.value,
    group:groupInput.value,
    notes:notesInput.value
   };
   console.log(user);
   userlist.push(user)
   clearform()
    
}

function clearform(){
     nameInput.value=null
     numberInput.value=null
     emailInput.value=null
     addressInput.value=null
     groupInput.value=null
     nameInput.value=null
     notesInput.value=null

}


function displayform(){
    var cartona=""
    for(var i=0; i<userlist.length; i++){
        cartona+=``
    }
}