














// var nameInput = document.getElementById("fullName")
// var numberInput=document.getElementById("phoneNumber")
// var emailInput=document.getElementById("emailAddress")
// var addressInput=document.getElementById("address")
// var groupInput=document.getElementById("contactGroup")
// var notesInput=document.getElementById("notes")
// var userlist=[]
// userlist=JSON.parse(localStorage.getItem("storage"))
// displayform()

// function adduser() {

//    var user = {
//     name: nameInput.value,
//     number:numberInput.value,
//     email:emailInput.value,
//     address:addressInput.value,
//     group:groupInput.value,
//     notes:notesInput.value
//    };
   
//    userlist.push(user)
//    localStorage.setItem("storage",JSON.stringify(userlist))
//    clearform()
//    displayform()
    
// }

// function clearform(){
//      nameInput.value=null
//      numberInput.value=null
//      emailInput.value=null
//      addressInput.value=null
//      groupInput.value=null
//      nameInput.value=null
//      notesInput.value=null

// }


// function displayform(){

//     var cartona = ""

//     for(var i=0; i<userlist.length; i++){
//         cartona+=`
//                         <div class="card p-3 shadow-sm contact-card-main col-md-6">
//                             <div class="d-flex align-items-center mb-3">
//                                 <div class="avatar-lg me-3 position-relative">
//                                     <span class="avatar-text">AA</span>
//                                     <i class="fas fa-star star-badge-top"></i>


//                                     <i class="fa-solid fa-heart-pulse  star-badge-bottom"></i>
//                                 </div>

                                
//                                 <div class="ms-3">
//                                     <h5 class="mb-0 fw-bold" id="name">${userlist[i].name}</h5>
//                                     <p class="text-muted mb-0" id="number"><i
//                                             class="fa-solid fa-phone iconnum "></i>${userlist[i].number}</p>
//                                 </div>
//                             </div>

//                             <ul class="list-unstyled contact-details-list">
//                                 <li><i class="fas fa-envelope  me-2 iconemail" id="email"></i> ${userlist[i].email}</li>
//                                 <li><i class="fas fa-map-marker-alt  me-2 iconlocation" id="location"></i> ${userlist[i].address}</li>
//                             </ul>

//                             <div class="d-flex my-2">
//                                 <span
//                                     class="badge rounded-pill bg-success me-2 tag-custom Friends fw-bolder">Friends</span>
//                                 <span class="badge rounded-pill bg-danger tag-custom Emergency fw-bolder"><i
//                                         class="fa-solid fa-heart-pulse text-danger"></i>Emergency</span>
//                             </div>

//                             <div
//                                 class="d-flex justify-content-between align-items-center contact-actions pt-3 border-top ">
//                                 <div class="d-flex justify-content-start">
//                                     <a href="#" class="btn btn-icon me-3"><i
//                                             class="fa-solid fa-phone icon-green "></i></a>
//                                     <a href="#" class="btn btn-icon me-3"><i
//                                             class="fas fa-envelope icon-purple"></i></a>
//                                 </div>


//                                 <div class="d-flex justify-content-end">
//                                     <a href="#" class="btn btn-icon me-3"><i class="fas fa-star icon-yellow"></i></a>
//                                     <a href="#" class="btn btn-icon me-3"><i
//                                             class="fa-solid fa-heart-pulse icon-red"></i></a>
//                                    <button class="btn btn-icon me-3"><i
//                                                 class="fas fa-pencil-alt icon-update"></i></button>
//                                         <button  onclick="deletediv(${i})" class="btn btn-icon"><i
//                                                 class="fas fa-trash-alt icon-delete"></i></button>

//                             </div>
//                         </div>
//                     </div>
// `
//     }

//     document.getElementById('repete').innerHTML=cartona
// }
//  function deletediv(i){
//     userlist.splice(i,1)
//     localStorage.setItem("storage",JSON.stringify(userlist))
//     displayform()
//  }
























































var nameInput = document.getElementById("fullName");
var numberInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("contactGroup");
var notesInput = document.getElementById("notes");

// جلب العنصر الخاص برسالة "No contacts found" من HTML
var noContactMessage = document.getElementById("noocontant");
// جلب عنصر المودال الرئيسي
var myModalEl = document.getElementById('myModal');


var userlist = [];
// قراءة البيانات من localStorage أو بدء قائمة فارغة
userlist = JSON.parse(localStorage.getItem("storage")) || [];

// استدعاء الدالة عند تحميل الصفحة لتحديد ما إذا كانت الرسالة ستظهر أو لا
displayform(); 

function adduser() {
   // التحقق من الحقول الإلزامية قبل الإضافة (يمكن إضافة مزيد من التحقق هنا)
   if (!nameInput.value || !numberInput.value) {
      alert("الاسم ورقم الهاتف حقلان إلزاميان.");
      return; // توقف العملية إذا كانت الحقول فارغة
   }

   var user = {
    name: nameInput.value,
    number: numberInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value
   };
   
   userlist.push(user);
   localStorage.setItem("storage", JSON.stringify(userlist));
   clearform();
   
   // إغلاق المودال بعد الحفظ بنجاح (باستخدام وظيفة Bootstrap)
   // تأكدي أن bootstrap.bundle.min.js محملة بشكل صحيح لتعمل هذه الوظيفة.
   var modal = bootstrap.Modal.getInstance(myModalEl);
   if (modal) {
       modal.hide();
   } else {
       // إذا لم يتم العثور على النسخة، قم بإنشاء نسخة جديدة وإخفائها
       new bootstrap.Modal(myModalEl).hide();
   }

   displayform(); // تحديث عرض القائمة
}

function clearform(){
     nameInput.value = null;
     numberInput.value = null;
     emailInput.value = null;
     addressInput.value = null;
     groupInput.value = "Select a group"; // إعادة تعيين الاختيار الافتراضي
     notesInput.value = null;
     
     // لإعادة تعيين خانات الـ Checkbox (إذا لزم الأمر)
     document.getElementById("favoriteCheck").checked = false;
     document.getElementById("emergencyCheck").checked = false;
}


function displayform(){

    var cartona = "";

    for(var i = 0; i < userlist.length; i++){
        // يمكنك هنا إضافة منطق لتحديد فئة الـ Friends و Emergency بناءً على بيانات المستخدم
        // لكننا سنستخدم القالب الثابت الذي أرسلتيه مؤقتاً
        
        cartona += `
                        <div class="card p-3 shadow-sm contact-card-main col-md-6">
                            <div class="d-flex align-items-center mb-3">
                                <div class="avatar-lg me-3 position-relative">
                                    <span class="avatar-text">${userlist[i].name.substring(0, 2).toUpperCase()}</span>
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
`;
    }

    document.getElementById('repete').innerHTML = cartona;

    // **التحكم في رسالة "No contacts found"**
    if(userlist.length > 0) {
        // إذا كان هناك جهات اتصال، أخفي الرسالة
        noContactMessage.style.display = 'none';
    } else {
        // إذا لم يكن هناك جهات اتصال، أظهري الرسالة
        noContactMessage.style.display = 'block';
    }
}


 function deletediv(i){
    userlist.splice(i, 1);
    localStorage.setItem("storage", JSON.stringify(userlist));
    displayform(); // تحديث العرض وإعادة التحقق من طول القائمة
 }