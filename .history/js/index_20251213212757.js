
// بنجيب العناصر الأساسية من الـ HTML
const noContact = document.getElementById("noocontant");
const contactsContainer = document.getElementById("repete");

// فانكشن بتتحكم في إظهار وإخفاء No Contact
function updateView() {
  // بنعد عدد الكروت اللي جوه repete
  const contactsCount = contactsContainer.children.length;

  if (contactsCount === 0) {
    noContact.style.display = "block";
  } else {
    noContact.style.display = "none";
  }
}

// الفانكشن اللي الزرار بيناديها
function adduser() {
  // مثال بسيط (عشان التجربة)
  const card = `
    <div class="card p-3 shadow-sm contact-card-main col-md-6">
      <h5 class="fw-bold">New Contact</h5>
      <p class="text-muted mb-0">01000000000</p>
    </div>
  `;

  contactsContainer.innerHTML += card;

  // نحدّث العرض
  updateView();
}

// أول ما الصفحة تفتح
updateView();
















var nameInput = document.getElementById("fullName")
var numberInput=document.getElementById("phoneNumber")
var emailInput=document.getElementById("emailAddress")
var addressInput=document.getElementById("address")
var groupInput=document.getElementById("contactGroup")
var notesInput=document.getElementById("notes")
var userlist=[]
userlist=JSON.parse(localStorage.getItem("storage"))
displayform()

function adduser() {

   var user = {
    name: nameInput.value,
    number:numberInput.value,
    email:emailInput.value,
    address:addressInput.value,
    group:groupInput.value,
    notes:notesInput.value
   };
   
   userlist.push(user)
   localStorage.setItem("storage",JSON.stringify(userlist))
   clearform()
   displayform()
    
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

    var cartona = ""

    for(var i=0; i<userlist.length; i++){
        cartona+=`
                        <div class="card p-3 shadow-sm contact-card-main col-md-6">
                            <div class="d-flex align-items-center mb-3">
                                <div class="avatar-lg me-3 position-relative">
                                    <span class="avatar-text">AA</span>
                                    <i class="fas fa-star star-badge-top"></i>


                                    <i class="fa-solid fa-heart-pulse  star-badge-bottom"></i>
                                </div>

                                
                                <div class="ms-3">
                                    <h5 class="mb-0 fw-bold" id="name">${userlist[i].name}</h5>
                                    <p class="text-muted mb-0" id="number"><i
                                            class="fa-solid fa-phone iconnum "></i>${userlist[i].number}</p>
                                </div>
                            </div>

                            <ul class="list-unstyled contact-details-list">
                                <li><i class="fas fa-envelope  me-2 iconemail" id="email"></i> ${userlist[i].email}</li>
                                <li><i class="fas fa-map-marker-alt  me-2 iconlocation" id="location"></i> ${userlist[i].address}</li>
                            </ul>

                            <div class="d-flex my-2">
                                <span
                                    class="badge rounded-pill bg-success me-2 tag-custom Friends fw-bolder">Friends</span>
                                <span class="badge rounded-pill bg-danger tag-custom Emergency fw-bolder"><i
                                        class="fa-solid fa-heart-pulse text-danger"></i>Emergency</span>
                            </div>

                            <div
                                class="d-flex justify-content-between align-items-center contact-actions pt-3 border-top ">
                                <div class="d-flex justify-content-start">
                                    <a href="#" class="btn btn-icon me-3"><i
                                            class="fa-solid fa-phone icon-green "></i></a>
                                    <a href="#" class="btn btn-icon me-3"><i
                                            class="fas fa-envelope icon-purple"></i></a>
                                </div>


                                <div class="d-flex justify-content-end">
                                    <a href="#" class="btn btn-icon me-3"><i class="fas fa-star icon-yellow"></i></a>
                                    <a href="#" class="btn btn-icon me-3"><i
                                            class="fa-solid fa-heart-pulse icon-red"></i></a>
                                   <button class="btn btn-icon me-3"><i
                                                class="fas fa-pencil-alt icon-update"></i></button>
                                        <button  onclick="deletediv(${i})" class="btn btn-icon"><i
                                                class="fas fa-trash-alt icon-delete"></i></button>

                            </div>
                        </div>
                    </div>
`
    }

    document.getElementById('repete').innerHTML=cartona
}
 function deletediv(i){
    userlist.splice(i,1)
    localStorage.setItem("storage",JSON.stringify(userlist))
    displayform()
 }