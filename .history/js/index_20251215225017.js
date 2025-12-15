var nameInput = document.getElementById("fullName");
var numberInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("contactGroup");
var notesInput = document.getElementById("notes");
var photoInput = document.getElementById("change");
var favInput = document.getElementById("favoriteCheck");
var emgInput = document.getElementById("emergencyCheck");


var noContactMessage = document.getElementById("noocontant");

var myModalEl = document.getElementById('repete');


var userlist = [];
// var userfav = [];
// var useremg = [];

if (localStorage.getItem("storage") !== null) {
    userlist = JSON.parse(localStorage.getItem("storage"));
} else {
    userlist = [];
}

displayform();
counttotal();
countfav();
countemg();




function adduser() {
    if (vailidationname() && vailidationnumber() && vailidationemail()) {

        var user = {
            name: nameInput.value,
            number: numberInput.value,
            email: emailInput.value,
            address: addressInput.value,
            group: groupInput.value,
            notes: notesInput.value,
            photo: photoInput.value,
            favourit: false,
            emergency: false
        };
        if (user.favourit) {
            userfav.push(user)
        }

        if (user.emergency) {
            useremg.push(user)
        }

        userlist.push(user);
        localStorage.setItem("storage", JSON.stringify(userlist));
        clearform();
        displayform();
        counttotal();
        countfav();
        countemg();


        Swal.fire({
            title: 'Updated!',
            text: 'added successfully',
            icon: 'success',
            confirmButtonText: 'Contact has been updated successfully.'
        })


    }

    else {
        Swal.fire({
            title: 'Error!',
            text: 'Fail',
            icon: 'error',
            confirmButtonText: 'ok'
        })
    }


}

function clearform() {
    nameInput.value = null;
    numberInput.value = null;
    emailInput.value = null;
    addressInput.value = null;
    groupInput.value = null;
    notesInput.value = null;
    photoInput.value = null;

    favInput.checked = false;
    emgInput.checked = false;

}


function displayform() {

    var cartona = "";

    if (userlist.length == 0) {
        document.getElementById("notfound").style.display = "block";
        document.getElementById("repete").innerHTML = "";
        return;
    } else {
        document.getElementById("notfound").style.display = "none";
    }

    for (var i = 0; i < userlist.length; i++) {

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
                                    <button class="btn btn-icon" onclick="toggleFav(${i})">
                                     <i class="fas fa-star ${userlist[i].favourit ? 'text-warning' : 'text-muted'}"></i>
                                    </button>
                                    <button class="btn btn-icon" onclick="toggleEmg(${i})">
                                    <i class="fa-solid fa-heart-pulse ${userlist[i].emergency ? 'text-danger' : 'text-muted'}"></i>
                                    </button>
                                   <button  data-bs-toggle="modal" data-bs-target="#myModal"  onclick="setform(${i})" class="btn btn-icon me-3"><i
                                                class="fas fa-pencil-alt icon-update"></i></button>
                                                
                                        <button  onclick="deletediv(${i})" class="btn btn-icon"><i
                                                class="fas fa-trash-alt icon-delete"></i></button>

                            </div>
                        </div>
                    </div>
`;
    }

    document.getElementById('repete').innerHTML = cartona;


    // if (userlist.length > 0) {

    //     noContactMessage.style.display = 'none';
    // } else {

    //     noContactMessage.style.display = 'block';
    // }
}


function deletediv(i) {
    userlist.splice(i, 1);
    localStorage.setItem("storage", JSON.stringify(userlist));
    displayform();
    counttotal();
    countfav();
    countemg();

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    });


}



var asd = 0;
function setform(i) {
    asd = i
    document.getElementById("addbtn").classList.replace("d-block", "d-none")
    document.getElementById("updatebtn").classList.replace("d-none", "d-block")
    nameInput.value = userlist[i].name
    numberInput.value = userlist[i].number
    emailInput.value = userlist[i].email
    addressInput.value = userlist[i].address
    groupInput.value = userlist[i].group
    notesInput.value = userlist[i].notes
    photoInput.value = userlist[i].photo
    favInput.checked = userlist[i].favourit
    emgInput.checked = userlist[i].emergency


}


function updateform() {
    var user = {
        name: nameInput.value,
        number: numberInput.value,
        email: emailInput.value,
        address: addressInput.value,
        group: groupInput.value,
        notes: notesInput.value,
        photo: photoInput.value,
        favourit: favInput.checked,
        emergency: emgInput.checked
    };

    userlist.splice(asd, 1, user);
    localStorage.setItem("storage", JSON.stringify(userlist))
    displayform();
    counttotal();
    countfav();
    countemg();
    clearform()
    document.getElementById("addbtn").classList.replace("d-none", "d-block")
    document.getElementById("updatebtn").classList.replace("d-block", "d-none")

}





// function getfav(){
//   for(var i = 0; i < userlist.length; i++){
//     if(userlist[i].favourit)
//         userfav.push(userlist[i])
// }

// var cartonaa=''
// for(var i = 0; i < userfav.length; i++){
//     cartonaa+=`
//                             <div class="card p-3 shadow-sm mb-3 sidebar-contact-card bg-white">
//                                 <div class="d-flex justify-content-between align-items-center">
//                                     <div class="d-flex align-items-center">
//                                         <div class="avatar-sm me-3">
//                                             <span class="avatar-text">AA</span>
//                                         </div>
//                                         <div>
//                                             <h6 class="mb-0 fw-bold">Alaa mohamed</h6>
//                                             <p class="text-secondary mb-0 small">01010875339</p>
//                                         </div>
//                                     </div>
//                                     <a href="#" class="btn btn-sm ">
//                                         <i class="fa-solid fa-phone text-success "></i>
//                                 </div>
//                             </div>`
// }
// document.getElementById("favoutit").innerHTML=cartonaa;
// }



// function getemg(){
//   for(var i = 0; i < userlist.length; i++){
//     if(userlist[i].emergency)
//         useremg.push(userlist[i])
// }
// }



// var cartona=""

// var searchinput=document.getElementById("searchinput")

// function searchform(){


//     for(var i=0; i<userlist.length;i++) {
//         if(userlist[i].name.toLowerCase().includes(searchinput.value.toLowerCase())){
//             cartona+= `
//                         <div class="card p-3 shadow-sm contact-card-main col-md-6">
//                             <div class="d-flex align-items-center mb-3">
//                                 <div class="avatar-lg me-3 position-relative">
//                                     <span class="avatar-text">${userlist[i].name.substring(0, 2).toUpperCase()}</span>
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
//                                    <button  data-bs-toggle="modal" data-bs-target="#myModal"  onclick="setform(${i})" class="btn btn-icon me-3"><i
//                                                 class="fas fa-pencil-alt icon-update"></i></button>

//                                         <button  onclick="deletediv(${i})" class="btn btn-icon"><i
//                                                 class="fas fa-trash-alt icon-delete"></i></button>

//                             </div>
//                         </div>
//                     </div>
// `;

//         }

//     }

//           document.getElementById('repete').innerHTML = cartona;
// }



function searchform() {

    var cartona = "";   // 👈 مهم جدًا

    for (var i = 0; i < userlist.length; i++) {

        if (
            userlist[i].name.toLowerCase().includes(
                searchinput.value.toLowerCase())
        ) {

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
                                   <button  data-bs-toggle="modal" data-bs-target="#myModal"  onclick="setform(${i})" class="btn btn-icon me-3"><i
                                                class="fas fa-pencil-alt icon-update"></i></button>
                                                
                                        <button  onclick="deletediv(${i})" class="btn btn-icon"><i
                                                class="fas fa-trash-alt icon-delete"></i></button>

                            </div>
                        </div>
                    </div>
            `;
        }
    }

    document.getElementById("repete").innerHTML = cartona;


    if (userlist.length > 0) {

        noContactMessage.style.display = 'block';
    } else {

        noContactMessage.style.display = 'none';
    }

}



function vailidationname() {

    var text = nameInput.value
    var regex = /^[A-Za-z ]{2,50}$/;
    var msgname = document.getElementById("msgname")
    if (regex.test(text)) {
        console.log("match");
        nameInput.classList.add("is-valid")
        nameInput.classList.remove("is-invalid")
        msgname.classList.add("d-none")
        return true

    }
    else {
        console.log("no match");
        nameInput.classList.add("is-invalid")
        nameInput.classList.remove("is-valid")
        msgname.classList.remove("d-none")
        return false
    }


}


function vailidationnumber() {

    var text = numberInput.value
    var regex = /^01[0-2,5][0-9]{8}$/
    var msgnum = document.getElementById("msgnum")
    if (regex.test(text)) {
        console.log("match");
        numberInput.classList.add("is-valid")
        numberInput.classList.remove("is-invalid")
        msgnum.classList.add("d-none")
        return true

    }
    else {
        console.log("no match");
        numberInput.classList.add("is-invalid")
        numberInput.classList.remove("is-valid")
        msgnum.classList.remove("d-none")
        return false
    }


}

function vailidationemail() {

    var text = emailInput.value
    var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    var msgemail = document.getElementById("msgemail")
    if (regex.test(text)) {
        console.log("match");
        emailInput.classList.add("is-valid")
        emailInput.classList.remove("is-invalid")
        msgemail.classList.add("d-none")
        return true

    }
    else {
        console.log("no match");
        emailInput.classList.add("is-invalid")
        emailInput.classList.remove("is-valid")
        msgemail.classList.remove("d-none")
        return false
    }


}








function counttotal() {
    document.getElementById("total").innerHTML = userlist.length;
}



function countfav() {
    var count = 0;
    for (var i = 0; i < userlist.length; i++) {
        if (userlist[i].favourit) {
            count++;
        }
    }
    document.getElementById("fav").innerHTML = count;
}



function countemg() {
    var count = 0;
    for (var i = 0; i < userlist.length; i++) {
        if (userlist[i].emergency) {
            count++;
        }
    }
    document.getElementById("emergency").innerHTML = count;
}

function toggleFav(index) {
    userlist[index].favourit = !userlist[index].favourit;
    localStorage.setItem("storage", JSON.stringify(userlist));
    displayform();
    countfav();
}

function toggleEmg(index) {
    userlist[index].emergency = !userlist[index].emergency;
    localStorage.setItem("storage", JSON.stringify(userlist));
    displayform();
    countemg();
}