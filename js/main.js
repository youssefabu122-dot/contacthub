var contactModel = document.getElementById("contactModal");

var userName = document.getElementById("userName");
var userPhone = document.getElementById("userPhone");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var contactGroup = document.getElementById("contactGroup");
var favoriteContact = document.getElementById("favoriteContact");
var emergencyContact = document.getElementById("emergencyContact");
var emptyContacts = document.getElementById("emptyContacts");
var contactsContainer = document.getElementById("contactsContainer");
var favoritesContainer =  document.getElementById("favoritesContainer");
var emergencyContainer = document.getElementById("emergencyContainer");
var totalCount = document.getElementById("totalCount");
var favoriteCount = document.getElementById("favoriteCount");
var emergencyCount = document.getElementById("emergencyCount");
var contactsCount = document.getElementById("contactsCount");

var saveButton = document.getElementById("saveButton");
var searchInput = document.getElementById("searchInput");

var PATTERNS = {
  name: /^[A-Za-z\u0600-\u06FF][A-Za-z\u0600-\u06FF\s'-]{1,49}$/,
  phone: /^\+?[0-9\s-]{7,20}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  address: /^.{3,100}$/
};


var infoList = [];


/* =================================
   Get users from Local Storage
================================= */

if (localStorage.getItem("users") != null) {
  infoList = JSON.parse(localStorage.getItem("users"));
}


/*this for loop is responsible to give boolean data to
  favourite and emergency so we can use it later since it is not mandetaory*/
for (var i = 0; i < infoList.length; i++) {

  if (typeof infoList[i].favorite !== "boolean") {
    infoList[i].favorite = false;
  }

  if (typeof infoList[i].emergency !== "boolean") {
    infoList[i].emergency = false;
  }
}

displayAll();


/* =================================
   Open Add Contact Modal
================================= */

function addUser() {
  contactModel.classList.remove("d-none");
}


/* =================================
   Get initials
================================= */

function getInitials(name) {

  var words = name.trim().split(/\s+/);

  if (words.length === 0 ||words[0] === "") {
    return "";
  }


  if (words.length === 1) {
    return words[0][0].toUpperCase();
  }

  var firstLetter = words[0][0];

  var lastLetter = words[words.length - 1][0];

  return (firstLetter + lastLetter).toUpperCase();
}


/* =================================
   Save User
================================= */

function saveUser() {

  if (validateAll() === false) {

    Swal.fire({
      icon: "error",
      title: "Invalid Data",
      text: "Please enter the required contact information correctly"
    });
    return;
  }


  var groupValue;
  var favoriteValue;
  var emergencyValue;

  if (contactGroup.value !== "") {
    groupValue = contactGroup.value;
  } else {
    groupValue = "Other";
  }


  if (favoriteContact.checked === true) {
    favoriteValue = true;
  } else {
    favoriteValue = false;
  }


  if (emergencyContact.checked === true) {
    emergencyValue = true;
  } else {
    emergencyValue = false;
  }


  var user = {
    name: userName.value.trim(),
    phone: userPhone.value.trim(),
    email: userEmail.value.trim(),
    address: userAddress.value.trim(),
    group: groupValue,
    favorite: favoriteValue,
    emergency: emergencyValue
  };


  infoList.push(user);

  localStorage.setItem("users",JSON.stringify(infoList));

  displayAll();

  clearForm();
  contactModel.classList.add("d-none");

  Swal.fire({
    icon: "success",
    title: "Contact Added Successfully",
    text: "The contact has been added successfully",
    timer: 1600,
    showConfirmButton: false
  });
}


/* =================================
   Clear Form
================================= */

function clearForm() {

  userName.value = "";
  userPhone.value = "";
  userEmail.value = "";
  userAddress.value = "";


  if (contactGroup) {
    contactGroup.value = "";
  }

  if (favoriteContact) {
    favoriteContact.checked = false;
  }

  if (emergencyContact) {
    emergencyContact.checked = false;
  }

  resetErrors();
}



/* =================================
   Display Everything
================================= */

function displayAll() {

  displayUserList(infoList);

  displayFavorites();

  displayEmergency();

  updateCounters();
}



/* =================================
   Update Counters
================================= */

function updateCounters() {

  var favoritesNumber = 0;
  var emergencyNumber = 0;


  for (var i = 0;i < infoList.length;i++) {

    if (infoList[i].favorite === true) {
      favoritesNumber++;
    }


    if (infoList[i].emergency === true) {
      emergencyNumber++;
    }
  }


  totalCount.textContent = infoList.length;

  favoriteCount.textContent = favoritesNumber;

  emergencyCount.textContent = emergencyNumber;

  contactsCount.textContent = infoList.length;
}


/* =================================
   Display User Cards
================================= */

function displayUserList(list) {


  if (list.length === 0) {

    emptyContacts.classList.remove(
      "d-none"
    );

    contactsContainer.innerHTML = "";

    return;
  }


  emptyContacts.classList.add("d-none");


  var cartona = ``;

  for (var i = 0; i < list.length;i++) {

    var favoriteBadge = "";
    var emergencyBadge = "";

    var favoriteTextClass;
    var favoriteIconClass;

    var emergencyTextClass;
    var emergencyIconClass;


    

    if (list[i].favorite === true) {

      favoriteBadge = `
        <span
          class="badge bg-warning-subtle text-warning-emphasis fw-normal px-2 py-2"
        >
          <i class="fa-solid fa-star me-1"></i>
          Favorite
        </span>
      `;

      favoriteTextClass ="text-warning";

      favoriteIconClass ="fa-solid";

    } else {

      favoriteTextClass = "text-secondary";

      favoriteIconClass = "fa-regular";
    }


    if (list[i].emergency === true) {

      emergencyBadge = `
        <span
          class="badge bg-danger-subtle text-danger fw-normal px-2 py-2"
        >
          <i class="fa-solid fa-heart-pulse me-1"></i>
          Emergency
        </span>
      `;

      emergencyTextClass ="text-danger";

      emergencyIconClass = "fa-solid fa-heart-pulse";

    } else {

      emergencyTextClass = "text-secondary";

      emergencyIconClass = "fa-regular fa-heart";
    }


    cartona += `
      <div class="col-12 col-md-6">

        <div
          class="card border-0 shadow-sm rounded-4 overflow-hidden h-100"
        >

          <div class="card-body p-3">

            <div
              class="d-flex align-items-start gap-3 mb-3"
            >

              <div
                class="contact-avatar d-flex align-items-center justify-content-center text-white rounded-3 flex-shrink-0"
              >
                ${getInitials(list[i].name)}
              </div>


              <div
                class="flex-grow-1 overflow-hidden"
              >

                <h5
                  class="fs-6 fw-bold text-dark mb-2 text-truncate"
                >
                  ${list[i].name}
                </h5>


                <div
                  class="d-flex align-items-center gap-2 text-secondary"
                >

                  <span
                    class="info-icon phone-icon d-flex align-items-center justify-content-center rounded-2"
                  >
                    <i
                      class="fa-solid fa-phone"
                    ></i>
                  </span>

                  <span class="small">
                    ${list[i].phone}
                  </span>

                </div>

              </div>

            </div>


            <div
              class="d-flex align-items-center gap-2 text-secondary mb-2"
            >

              <span
                class="info-icon email-icon d-flex align-items-center justify-content-center rounded-2"
              >
                <i
                  class="fa-solid fa-envelope"
                ></i>
              </span>

              <span
                class="small text-truncate"
              >
                ${list[i].email || "No email"}
              </span>

            </div>


            <div
              class="d-flex align-items-center gap-2 text-secondary mb-3"
            >

              <span
                class="info-icon address-icon d-flex align-items-center justify-content-center rounded-2"
              >
                <i
                  class="fa-solid fa-location-dot"
                ></i>
              </span>

              <span class="small">
                ${list[i].address || "No address"}
              </span>

            </div>


            <div
              class="d-flex align-items-center flex-wrap gap-2"
            >

              <span
                class="badge family-badge fw-normal px-2 py-2"
              >
                ${list[i].group || "Other"}
              </span>


              ${favoriteBadge}

              ${emergencyBadge}

            </div>

          </div>


          <div
            class="card-footer bg-light border-top d-flex align-items-center justify-content-between py-2 px-3"
          >

            <div
              class="d-flex align-items-center gap-2"
            >

              <a
                href="tel:${list[i].phone}"
                class="btn call-btn btn-sm"
                title="Call"
              >
                <i
                  class="fa-solid fa-phone"
                ></i>
              </a>


              <a
                href="mailto:${list[i].email}"
                class="btn email-btn btn-sm"
                title="Send Email"
              >
                <i
                  class="fa-solid fa-envelope"
                ></i>
              </a>

            </div>


            <div
              class="d-flex align-items-center gap-1"
            >

              <button
                type="button"
                class="btn btn-sm ${favoriteTextClass}"
                title="Favorite"
                onclick = "toggleFavorite(${i})"
              >
                <i
                  class="${favoriteIconClass} fa-star"
                ></i>
              </button>


              <button
                type="button"
                class="btn btn-sm ${emergencyTextClass}"
                title="Emergency"
                onclick = "toggleEmergency(${i})"
              >
                <i
                  class="${emergencyIconClass}"
                ></i>
              </button>


              <button
                type="button"
                class="btn btn-sm text-secondary"
                title="Edit"
                onclick = "setFormToUpdate(${i})"
              >
                <i
                  class="fa-solid fa-pen"
                ></i>
              </button>


              <button
                type="button"
                class="btn btn-sm text-secondary delete-btn"
                title="Delete"
                onclick="deleteUser(${i})"
              >
                <i
                  class="fa-solid fa-trash"
                ></i>
              </button>

            </div>

          </div>

        </div>

      </div>
    `;
  }

  contactsContainer.innerHTML = cartona;
}



/* =================================
   Display Favorites
================================= */

function displayFavorites() {

  var cartona = ``;
  var favoritesNumber = 0;


  for (var i = 0;i < infoList.length;i++) {

    if (infoList[i].favorite === true) {

      favoritesNumber++;

      cartona += `
        <div
          class="d-flex align-items-center gap-2 bg-light rounded-3 p-2 w-100"
        >

          <div
            class="mini-contact-avatar favorite-mini-avatar d-flex align-items-center justify-content-center text-white rounded-3 flex-shrink-0"
          >
            ${getInitials(infoList[i].name)}
          </div>


          <div
            class="flex-grow-1 overflow-hidden"
          >

            <h6
              class="mb-0 text-truncate"
            >
              ${infoList[i].name}
            </h6>

            <small
              class="text-secondary"
            >
              ${infoList[i].phone}
            </small>

          </div>


          <a
            href="tel:${infoList[i].phone}"
            class="btn call-btn btn-sm flex-shrink-0"
            title="Call"
          >
            <i
              class="fa-solid fa-phone"
            ></i>
          </a>

        </div>
      `;
    }
  }


  if (favoritesNumber === 0) {

    favoritesContainer.innerHTML = `
      <p
        class="empty-side-message mb-0"
      >
        No favorites yet
      </p>
    `;

    return;
  }

  favoritesContainer.innerHTML = cartona;
}



/* =================================
   Display Emergency Contacts
================================= */

function displayEmergency() {

  var cartona = ``;
  var emergencyNumber = 0;


  for ( var i = 0;i < infoList.length; i++) {

    if (infoList[i].emergency === true ) {

      emergencyNumber++;

      cartona += `
        <div
          class="d-flex align-items-center gap-2 bg-light rounded-3 p-2 w-100"
        >

          <div
            class="mini-contact-avatar emergency-mini-avatar d-flex align-items-center justify-content-center text-white rounded-3 flex-shrink-0"
          >
            ${getInitials(infoList[i].name)}
          </div>


          <div
            class="flex-grow-1 overflow-hidden"
          >

            <h6
              class="mb-0 text-truncate"
            >
              ${infoList[i].name}
            </h6>

            <small
              class="text-secondary"
            >
              ${infoList[i].phone}
            </small>

          </div>


          <a
            href="tel:${infoList[i].phone}"
            class="btn emergency-call-btn btn-sm flex-shrink-0"
            title="Call"
          >
            <i
              class="fa-solid fa-phone"
            ></i>
          </a>

        </div>
      `;
    }
  }


  if (emergencyNumber === 0) {

    emergencyContainer.innerHTML = `
      <p
        class="empty-side-message mb-0"
      >
        No emergency contacts
      </p>
    `;

    return;
  }


  emergencyContainer.innerHTML = cartona;
}

//==================================
/*Toggle for favoriteContact and emergencyContact*/
//==================================
function toggleFavorite(index){
    if(infoList[index].favorite === true){
        infoList[index].favorite = false;
    }else{
         infoList[index].favorite = true;
    }
    localStorage.setItem("users" , JSON.stringify(infoList));
    displayAll();
}

function toggleEmergency(index){
if(infoList[index].emergency === true){
        infoList[index].emergency = false;
    }else{
         infoList[index].emergency = true;
    }
    localStorage.setItem("users" , JSON.stringify(infoList));
    displayAll();
}


//==================================
/*Function to delete user */
//==================================
function deleteUser(index) {

  Swal.fire({
    title: "Are you sure?",
    text: "You will not be able to recover this contact",
    icon: "warning",

    showCancelButton: true,

    confirmButtonText: "Yes, delete it",
    cancelButtonText: "Cancel",

    confirmButtonColor: "#d33",
    cancelButtonColor: "#6c757d",

    reverseButtons: true

  }).then(function (result) {
    if (result.isConfirmed === true) {
      infoList.splice(index, 1);
      localStorage.setItem("users",JSON.stringify(infoList));


      displayAll();

      Swal.fire({
        icon: "success",
        title: "Contact Deleted Successfully",
        text: "The contact has been deleted",
        timer: 1600,
        showConfirmButton: false
      });
    }
  });
}



 //==================================
/*Function to update user */
//==================================
var updateIndex;
//inilize function to update
function setFormToUpdate(index) {

  updateIndex = index;
  userName.value = infoList[index].name;
  userPhone.value = infoList[index].phone;
  userEmail.value = infoList[index].email;
  userAddress.value = infoList[index].address;
  contactGroup.value = infoList[index].group;
  favoriteContact.checked =infoList[index].favorite;

  emergencyContact.checked =infoList[index].emergency;

  saveButton.innerHTML = "Update Contact";
  saveButton.setAttribute("onclick","updateUser(" + index + ")");

  contactModel.classList.remove("d-none");
}

//update function
function updateUser(index) {

  if (validateAll() === false) {

    Swal.fire({
      icon: "error",
      title: "Invalid Data",
      text: "Please enter the required contact information correctly"
    });

    return;
  }


  var groupValue;
  var favoriteValue;
  var emergencyValue;


  if (contactGroup.value !== "") {
    groupValue = contactGroup.value;
  } else {
    groupValue = "Other";
  }


  if (favoriteContact.checked === true) {
    favoriteValue = true;
  } else {
    favoriteValue = false;
  }


  if (emergencyContact.checked === true) {
    emergencyValue = true;
  } else {
    emergencyValue = false;
  }


  infoList[index].name = userName.value.trim();

  infoList[index].phone = userPhone.value.trim();

  infoList[index].email = userEmail.value.trim();

  infoList[index].address = userAddress.value.trim();

  infoList[index].group = groupValue;

  infoList[index].favorite = favoriteValue;

  infoList[index].emergency = emergencyValue;


  localStorage.setItem("users",JSON.stringify(infoList));


  displayAll();

  clearForm();


  saveButton.innerHTML = "Save Contact";

  saveButton.setAttribute("onclick","saveUser()");


  contactModel.classList.add("d-none");

  Swal.fire({
    icon: "success",
    title: "Contact Updated Successfully",
    text: "The contact information has been updated",
    timer: 1600,
    showConfirmButton: false
  });
}

// function to close form
function closeContactModal() {
  contactModel.classList.add("d-none");

  clearForm();

  saveButton.innerHTML = "Save Contact";

  saveButton.setAttribute("onclick","saveUser()");
}


//==================================
/* Validation Functions */
//==================================

function resetErrors() {

  userName.classList.remove("is-valid","is-invalid");

  userPhone.classList.remove("is-valid","is-invalid");

  userEmail.classList.remove("is-valid","is-invalid");

  userAddress.classList.remove( "is-valid","is-invalid");
}


function validate(input, optional) {

  input.classList.remove("is-valid","is-invalid" );


  var inputValue = input.value.trim();


  if ( optional === true && inputValue === ""){
    return true;
  }


  var patternName =input.getAttribute("data-pattern-name");


  var isValid = true;


  if (PATTERNS[patternName].test(inputValue) === false) {
    isValid = false;
    input.classList.add("is-invalid" );
  } else {

    input.classList.add( "is-valid");
  }
  return isValid;
}


function validateAll() {

  resetErrors();


  var isNameValid = validate(userName, false);

  var isPhoneValid = validate(userPhone, false);

  var isEmailValid = validate(userEmail, true);

  var isAddressValid = validate(userAddress, true);


  var isFormValid = true;


  if (isNameValid === false) {
     isFormValid = false;
  }


  if (isPhoneValid === false) {
    isFormValid = false;
  }


  if (isEmailValid === false) {
    isFormValid = false;
  }


  if (isAddressValid === false) {
    isFormValid = false;
  }
  return isFormValid;
}


//==================================
/* Search Functions */
//==================================

function searchContacts(searchValue) {

  var result = [];

  var searchText = searchValue.trim().toLowerCase();

  if (searchText === "") {
    return infoList;
  }


  for (var i = 0;i < infoList.length;i++) {

    var contactName = infoList[i].name.toLowerCase();

    var contactPhone = infoList[i].phone.toLowerCase();

    var contactEmail = "";

    if (infoList[i].email) {

      contactEmail =
        infoList[i].email.toLowerCase();
    }


    var nameMatches = contactName.includes(searchText);

    var phoneMatches = contactPhone.includes(searchText);

    var emailMatches = contactEmail.includes(searchText);


    if ( nameMatches === true || phoneMatches === true || emailMatches === true ) {
      result.push(infoList[i]);
    }
  }

  return result;
}


function startSearch() {

  var searchResult = searchContacts( searchInput.value);
  displayUserList(searchResult);
}
