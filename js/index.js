// var pepolePhoto = document.getElementById("avatarPreview")
var pepoleInputFn = document.getElementById("inputfn");
var pepoleInputPhone = document.getElementById("inputphone");
var pepoleInputEmail = document.getElementById("inputEmail");
var pepoleInputAddress = document.getElementById("inputaddress");
var pepoleInputGroup = document.getElementById("inputgroup");
var pepoleDesc = document.getElementById("exampleFormControlTextarea1");
var pepoleGridCheck1 = document.getElementById("gridCheck1");
var pepoleGridCheck2 = document.getElementById("gridCheck2");
var savebut = document.getElementById("savebut");
var updatebut = document.getElementById("updatebut");
var modal = new bootstrap.Modal(document.getElementById("staticBackdrop"));
var totelTotal = document.getElementById("totelTotal");
var totalFav = document.getElementById("totalFav");
var totalEmergency = document.getElementById("totalEmergency");
var totelcontacts = document.getElementById("totelcontacts");
var noContacts = document.getElementById("noContacts");
var favduf = document.getElementById("favduf");
var Emergduf = document.getElementById("Emergduf");




var allPepoleNum = [];
if (localStorage.getItem("allNum") != null){
  allPepoleNum = JSON.parse(localStorage.getItem("allNum"));
  display();
  displayEmergCard();
  displayFavCard();
  ViewCard();
  ViewCardFav();
  ViewCardEmerg();
}

function validtionName() {
  var regex = /^[A-Za-zأ-ي]+(\s[A-Za-zأ-ي]+)+$/;

  if (regex.test(pepoleInputFn.value)) {
    document.getElementById("alertName").classList.replace("d-block" , "d-none");
    return true;
  }

  document.getElementById("alertName").classList.replace("d-none" , "d-block");
  return false;
}
function validtionNum() {
  var regex = /^01[0125][0-9]{8}$/;

  if (regex.test(pepoleInputPhone.value)) {
    document.getElementById("alertNum").classList.replace("d-block" , "d-none");
    return true;
  }

  document.getElementById("alertNum").classList.replace("d-none" , "d-block");
  return false;
}
function validtionEmail() {
  var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;

  if (regex.test(pepoleInputEmail.value)) {
    document.getElementById("alertEmail").classList.replace("d-block" , "d-none");
    return true;
  }

  document.getElementById("alertEmail").classList.replace("d-none" , "d-block");
  return false;
}

function addNumber() {
if (validtionName() == true && validtionNum() == true && validtionEmail() == true){
  var user ={
        fulltName : pepoleInputFn.value,
        phoneNumber: pepoleInputPhone.value,
        email: pepoleInputEmail.value,
        address: pepoleInputAddress.value,
        group: pepoleInputGroup.value,
        description: pepoleDesc.value,
        checkFav: pepoleGridCheck1.checked,
        checkEmerg: pepoleGridCheck2.checked,
        
    };

    allPepoleNum.push(user);
    localStorage.setItem("allNum" , JSON.stringify(allPepoleNum));

    display();
    displayEmergCard();
    displayFavCard();
    ViewCard();
    ViewCardFav();
    ViewCardEmerg();
    updateCountactNum();
    updateFavCount();
    updateEmergCount();
    clearInputs();
    modal.hide();
}

}


function clearInputs() {
    pepoleInputFn.value = "";
    pepoleInputPhone.value = "";
    pepoleInputEmail.value = "";
    pepoleInputAddress.value = "";
    pepoleInputGroup.value = "";
    pepoleDesc.value = "";
    pepoleGridCheck1.checked = false;
    pepoleGridCheck2.checked = false;
}

function display(){
    var cartoona ="";
    for(var i = 0; i< allPepoleNum.length; i++ ){
        cartoona +=`
        <div class="col-md-6 col-lg-4 pt-3  pe-2">
        <div class="card h-100">
                  <div>
                    <div class="p-2 d-flex">
                      <div class="total-f me-2 w-icon position-relative">
                        <span class="text-center text-white fw-bold"
                          ><p class="p-font"><i class="fa-solid fa-user text-white fs-small-3"></i></p></span
                        >
                        
                      </div>
                      <div>
                        <p class="style-fn mb-0">${allPepoleNum[i].fulltName}</p>
                        <p class="fw-bold fs-small-2 gray-color-sub mb-0">
                          <i
                            class="fa-solid fa-phone text-primary me-1 pt-2 ps-2 pb-2 pe-icon rounded-2"
                          ></i
                          >${allPepoleNum[i].phoneNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div class="card-body">
                    <div class="card-text d-flex">
                      <div class="emailw-icon">
                        <i class="fa-solid fa-envelope fs-small"></i>
                      </div>
                      <p class="gray-color-sub">${allPepoleNum[i].email}</p>
                    </div>
                    <div class="card-text d-flex mb-3">
                      <div class="locationw-icon">
                        <i class="fa-solid fa-location-dot fs-small"></i>
                      </div>
                      <p class="gray-color-sub">${allPepoleNum[i].address}</p>
                    </div>
                    <span class="box-select"
                      ><small class="psmall-color">${allPepoleNum[i].group}</small></span
                    >
                  </div>
                  <div class="card-footer d-flex justify-content-between py-2">
                    <div class="icons-footer d-flex ">
                      <div class="icon-phone">
                          <a class="icon-phone" href="tel:${allPepoleNum[i].phoneNumber}" title="Call">
                            <i class="fa-solid fa-phone fs-small ms-2"></i>
                          </a>
                        </div>
                        <div class="icon-email">
                          <a class="icon-email" href="mailto:${allPepoleNum[i].email}" title="Email">
                            <i class="fa-solid fa-envelope fs-small ms-2"></i>
                          </a>
                        </div>
                    </div>
                    <div class="icons-2footer d-flex">
                      <div onclick="toggleFav(${i})" class="icon-star">
                        <i class="fa-solid fa-star fs-small ${allPepoleNum[i].checkFav ? 'text-warning' : 'text-secondary'}"></i>
                      </div>
                      <div onclick="toggleEmerg(${i})" class="icon-heart" >
                        <i class="fa-solid fa-heart-pulse fs-small ${allPepoleNum[i].checkEmerg ? 'text-danger' : 'text-secondary'}"></i>
                      </div>
                      <div onclick="updateNum(${i})" class="icon-pen">
                        <i class="fa-solid fa-pen fs-small"></i>
                      </div>
                      <div  onclick="deleteNum(${i})" class="icon-pasket">
                        <i class="fa-solid fa-trash fs-small"></i>
                      </div>
                    </div>
                    
                  </div>
                </div>
                </div> `
  }
  document.getElementById("card").innerHTML = cartoona;
  updateCountactNum();
  updateCountactNum();
  updateFavCount();
  updateEmergCount();
}

function deleteNum(index) {
  var deletedName = allPepoleNum[index].fulltName;
  Swal.fire({
  title: "Delete Contact?",
  text: "Are you sure you want to delete " + deletedName +"? This action cannot be undone.",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#d33",
  cancelButtonColor: "#606773",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    allPepoleNum.splice(index , 1);
  localStorage.setItem("allNum" , JSON.stringify(allPepoleNum));
  
  display();
  displayEmergCard();
  displayFavCard();
  ViewCard();
  updateCountactNum();
  updateFavCount();
  updateEmergCount();

    Swal.fire({
      title: "Deleted!",
      text: deletedName + " Your file has been deleted.",
      icon: "success"
    });
  }
});
  
}

function searchByName(term) {
  var cartoona=""
  for (var i = 0; i < allPepoleNum.length; i++) {
    var name = allPepoleNum[i].fulltName.toLowerCase();
    var phone = allPepoleNum[i].phoneNumber.toLowerCase();
    var email = allPepoleNum[i].email.toLowerCase();
    var searchTerm = term.toLowerCase();

    if (name.includes(searchTerm) || phone.includes(searchTerm) || email.includes(searchTerm))  {
      cartoona +=`
        <div class="col">
        <div class="card h-100">
                  <div>
                    <div class="p-2 d-flex">
                      <div class="total-f me-2 w-icon position-relative">
                        <span class="text-center text-white fw-bold"
                          ><p class="p-font"><i class="fa-solid fa-user text-white fs-small-3"></i></p></span
                        >
                        
                      </div>
                      <div>
                        <p class="style-fn mb-0">${allPepoleNum[i].fulltName}</p>
                        <p class="fw-bold fs-small-2 gray-color-sub mb-0">
                          <i
                            class="fa-solid fa-phone text-primary me-1 pt-2 ps-2 pb-2 pe-icon rounded-2"
                          ></i
                          >${allPepoleNum[i].phoneNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div class="card-body">
                    <div class="card-text d-flex">
                      <div class="emailw-icon">
                        <i class="fa-solid fa-envelope fs-small"></i>
                      </div>
                      <p class="gray-color-sub">${allPepoleNum[i].email}</p>
                    </div>
                    <div class="card-text d-flex mb-3">
                      <div class="locationw-icon">
                        <i class="fa-solid fa-location-dot fs-small"></i>
                      </div>
                      <p class="gray-color-sub">${allPepoleNum[i].address}</p>
                    </div>
                    <span class="box-select"
                      ><small class="psmall-color">${allPepoleNum[i].group}</small></span
                    >
                  </div>
                  <div class="card-footer d-flex justify-content-between py-2">
                    <div class="icons-footer d-flex ">
                      <div class="icon-phone">
                          <a class="icon-phone" href="tel:${allPepoleNum[i].phoneNumber}" title="Call">
                            <i class="fa-solid fa-phone fs-small ms-2"></i>
                          </a>
                        </div>
                        <div class="icon-email">
                          <a class="icon-email" href="mailto:${allPepoleNum[i].email}" title="Email">
                            <i class="fa-solid fa-envelope fs-small ms-2"></i>
                          </a>
                        </div>
                    </div>
                    <div class="icons-2footer d-flex">
                      <div onclick="toggleFav(${i})" class="icon-star">
                        <i class="fa-solid fa-star fs-small ${allPepoleNum[i].checkFav ? 'text-warning' : 'text-secondary'}"></i>
                      </div>
                      <div onclick="toggleEmerg(${i})" class="icon-heart" >
                        <i class="fa-solid fa-heart-pulse fs-small ${allPepoleNum[i].checkEmerg ? 'text-danger' : 'text-secondary'}"></i>
                      </div>
                      <div onclick="updateNum(${i})" class="icon-pen">
                        <i class="fa-solid fa-pen fs-small"></i>
                      </div>
                      <div  onclick="deleteNum(${i})" class="icon-pasket">
                        <i class="fa-solid fa-trash fs-small"></i>
                      </div>
                    </div>
                    
                  </div>
                </div>
                </div> `
    }
  }
    document.getElementById("card").innerHTML = cartoona;

}

var reIndex;
function updateNum(index) {
  pepoleInputFn.value = allPepoleNum[index].fulltName;
  pepoleInputPhone.value = allPepoleNum[index].phoneNumber;
  pepoleInputEmail.value = allPepoleNum[index].email;
  pepoleInputAddress.value = allPepoleNum[index].address;
  pepoleInputGroup.value = allPepoleNum[index].group;
  pepoleDesc.value = allPepoleNum[index].description;
  pepoleGridCheck1.checked = allPepoleNum[index].checkFav;
  pepoleGridCheck2.checked = allPepoleNum[index].checkEmerg;

  savebut.classList.replace("d-block" , "d-none");
  updatebut.classList.replace("d-none" , "d-block");

  reIndex= index;

  modal.show();
}

function updateNumPrsonal(){
Swal.fire({
  position: "top-center",
  icon: "success",
  title: "Updated",
  text: "Contact has been updated successfully.",
  showConfirmButton: false,
  timer: 1500
});
  var user = {
        fulltName : pepoleInputFn.value,
        phoneNumber: pepoleInputPhone.value,
        email: pepoleInputEmail.value,
        address: pepoleInputAddress.value,
        group: pepoleInputGroup.value,
        description: pepoleDesc.value,
        checkFav: pepoleGridCheck1.checked,
        checkEmerg: pepoleGridCheck2.checked,
    };

    allPepoleNum.splice(reIndex , 1 , user);

    localStorage.setItem("allNum" , JSON.stringify(allPepoleNum));

    savebut.classList.replace("d-none" , "d-block");
    updatebut.classList.replace("d-block" , "d-none");

    modal.hide();
    display();
    displayFavCard();
    displayEmergCard();
    updateFavCount();
    updateEmergCount();
    clearInputs();
}

function updateCountactNum(){
  totelTotal.innerHTML = allPepoleNum.length;
  totelcontacts.innerHTML = allPepoleNum.length;
}

function updateFavCount() {
  var count = 0;
  for (var i = 0; i < allPepoleNum.length; i++) {
    if (allPepoleNum[i].checkFav === true) {
      count++;
    }
  }
  totalFav.innerHTML = count;
}

function updateEmergCount() {
  var count = 0;
  for (var i = 0; i < allPepoleNum.length; i++) {
    if (allPepoleNum[i].checkEmerg === true) {
      count++;
    }
  }
  totalEmergency.innerHTML = count;
}

function toggleFav(index){
  allPepoleNum[index].checkFav = !allPepoleNum[index].checkFav;
  localStorage.setItem("allNum", JSON.stringify(allPepoleNum));

  display();
  displayFavCard();
  ViewCard();
  ViewCardFav();
  ViewCardEmerg();
  updateCountactNum();
  updateFavCount();
  updateEmergCount();

}

function toggleEmerg(index){
  allPepoleNum[index].checkEmerg = !allPepoleNum[index].checkEmerg;  
  localStorage.setItem("allNum", JSON.stringify(allPepoleNum));

  display();
  displayEmergCard();
  ViewCard();
  ViewCardFav();
  ViewCardEmerg();
  updateCountactNum();
  updateFavCount();
  updateEmergCount();
}


function ViewCard() {
  if (allPepoleNum.length === 0) {
    document.getElementById("noContacts").classList.remove("d-none");
    document.getElementById("card").classList.add("d-none");
  } else {
    document.getElementById("noContacts").classList.add("d-none");
    document.getElementById("card").classList.remove("d-none");
  }
}


function ViewCardFav() {
    var hasFav = false;

  for (var i = 0; i < allPepoleNum.length; i++) {
    if (allPepoleNum[i].checkFav === true) {
      hasFav = true;
      break;
    }
  }

  if (!hasFav) {
    document.getElementById("favduf").classList.remove("d-none");
    document.getElementById("favrcard").classList.add("d-none");
  } else {
    document.getElementById("favduf").classList.add("d-none");
    document.getElementById("favrcard").classList.remove("d-none");
  }
}

function ViewCardEmerg() {

  var hasEmerg = false;

  for (var i = 0; i < allPepoleNum.length; i++) {
    if (allPepoleNum[i].checkEmerg === true) {
      hasEmerg = true;
      break;
    }
  }

  if (!hasEmerg) {
    document.getElementById("Emergduf").classList.remove("d-none");
    document.getElementById("Emergcard").classList.add("d-none");
  } else {
    document.getElementById("Emergduf").classList.add("d-none");
    document.getElementById("Emergcard").classList.remove("d-none");
  }
}


function displayEmergCard(){
    var cartoona ="";
    for(var i = 0; i< allPepoleNum.length; i++ ){
      if (allPepoleNum[i].checkEmerg === true) {
        cartoona +=`
        
                  <div class="p-2  mb-2 d-flex bg-card">
                    <div class="total-3 me-2  w-icon position-relative">
                      <span class="text-center text-white fw-bold"
                        ><p class="p-font">
                          <i
                            class="fa-solid fa-user text-white fs-small-3"
                          ></i></p
                      ></span>
                    </div>
                    <div>
                      <p class="style-fn mb-0">${allPepoleNum[i].fulltName}</p>
                      <p class="fw-bold fs-small-2 gray-color-sub mb-0">
                        ${allPepoleNum[i].phoneNumber}
                      </p>
                    </div>
                    <div>
                      <i
                        class="fa-solid fa-phone ms-3 pt-2 ps-2 pb-2 pe-icon rounded-2 "
                      ></i>
                    </div>
                  </div>
                
        `}
  }
  document.getElementById("Emergcard").innerHTML = cartoona;
  ViewCardEmerg();
  updateEmergCount();
}
function displayFavCard(){
    var cartoona ="";
    for(var i = 0; i< allPepoleNum.length; i++ ){
      if (allPepoleNum[i].checkFav === true) {
        cartoona +=`
        
                  <div class="p-2  mb-2 d-flex bg-card">
                    <div class="total-2 me-2  w-icon position-relative">
                      <span class="text-center text-white fw-bold"
                        ><p class="p-font">
                          <i
                            class="fa-solid fa-user text-white fs-small-3"
                          ></i></p
                      ></span>
                    </div>
                    <div>
                      <p class="style-fn mb-0">${allPepoleNum[i].fulltName}</p>
                      <p class="fw-bold fs-small-2 gray-color-sub mb-0">
                        ${allPepoleNum[i].phoneNumber}
                      </p>
                    </div>
                    <div>
                      <i
                        class="fa-solid fa-phone ms-3 pt-2 ps-2 pb-2 pe-icon rounded-2"
                      ></i>
                    </div>
                  </div>
                
        `
      }
  }
  document.getElementById("favrcard").innerHTML = cartoona;
  ViewCardFav();
  updateFavCount();
}
