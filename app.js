const form = document.getElementById("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const allergy = document.querySelector('input[name="allergy"]:checked');

  if (
    !firstName.value ||
    !lastName.value ||
    !dob.value ||
    !email.value ||
    !grade.value ||
    !address.value ||
    !city.value ||
    !shirt.value ||
    !instrument.value ||
    !allergy ||
    !parentName.value ||
    !parentPhone.value
  ) {
    alert("Barcha joylarni to‘ldiring!");
    return;
  }

  const data = {
    firstName: firstName.value,
    lastName: lastName.value,
    dob: dob.value,
    email: email.value,
    grade: grade.value,
    address: address.value,
    city: city.value,
    shirtSize: shirt.value,
    instrument: instrument.value,
    allergy: allergy.value,
    parentName: parentName.value,
    parentPhone: parentPhone.value
  };

  console.log(data);
  alert("Ma'lumotlar console'ga yuborildi!");
});