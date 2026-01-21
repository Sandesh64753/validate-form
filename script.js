const form = document.querySelector("#jobForm")

form.addEventListener("submit", (e) => {
    e.preventDefault()
    validateForm()
})

function validateForm() {

    const name = document.getElementById('Name')
    const email = document.getElementById('Email')
    const phone = document.getElementById('phone-number')
    const message = document.getElementById('message')

    let isValid = true

    // NAME VALIDATION
    if (name.value.trim().length < 3) {
        setError(name, "nameError", "Name must be at least 3 characters");
        isValid = false;
    } else {
        setSuccess(name, "nameError");

        // EMAIL VALIDATION
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
            setError(email, "emailError", "Enter a valid email address");
            isValid = false;
        } else {
            setSuccess(email, "emailError");
        }
    }

    // PHONE VALIDATION
    if (!/^\d{10}$/.test(phone.value.trim())) {
        setError(phone, "phoneError", "Phone must be 10 digits");
        isValid = false;
    } else {
        setSuccess(phone, "phoneError");
    }

    // MESSAGE VALIDATION
    if (message.value.trim().length < 20) {
        setError(message, "messageError", "Message must be at least 20 characters");
        isValid = false;
    } else {
        setSuccess(message, "messageError");
    }

    if (isValid) {
        alert("Application Submitted Successfully!");
        form.reset();
    }

    function setError(input, errorId, message) {
        document.getElementById(errorId).innerText = message;
        input.classList.add("error-border");
        input.classList.remove("success");
    }

    function setSuccess(input, errorId) {
        document.getElementById(errorId).innerText = "";
        input.classList.add("success");
        input.classList.remove("error-border");
    }

}