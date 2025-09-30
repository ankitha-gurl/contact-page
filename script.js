document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let isValid = true;

  // Input values
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const email = document.getElementById("email").value.trim();
  const education = document.getElementById("education").value.trim();

  // Error fields
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const addressError = document.getElementById("addressError");
  const emailError = document.getElementById("emailError");
  const educationError = document.getElementById("educationError");
  const successMessage = document.getElementById("successMessage");

  // Reset errors
  nameError.textContent = "";
  phoneError.textContent = "";
  addressError.textContent = "";
  emailError.textContent = "";
  educationError.textContent = "";
  successMessage.textContent = "";

  // Name validation
  if (name === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }

  // Phone validation (only digits, 10–15 length)
  const phonePattern = /^[0-9]{10,15}$/;
  if (phone === "") {
    phoneError.textContent = "Phone number is required";
    isValid = false;
  } else if (!phonePattern.test(phone)) {
    phoneError.textContent = "Enter a valid phone number (10–15 digits)";
    isValid = false;
  }

  // Address validation
  if (address === "") {
    addressError.textContent = "Address cannot be empty";
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email address";
    isValid = false;
  }

  // Education validation
  if (education === "") {
    educationError.textContent = "Education field is required";
    isValid = false;
  }

  // Success
  if (isValid) {
    successMessage.textContent = "✅ Form submitted successfully!";
    document.getElementById("contactForm").reset();
  }
});
