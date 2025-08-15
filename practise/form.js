function validateForm(event) {
    event.preventDefault(); // Prevents form submission until validation passes

    let name = document.getElementById("name").value.trim();
    let rollno = document.getElementById("rollno").value.trim();
    let address = document.getElementById("address").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let dob = document.getElementById("dob").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let subjects = document.querySelectorAll('input[name="subject"]:checked');
    let country = document.getElementById("country").value;

    let phonePattern = /^[0-9]{10}$/;

    if (name === "") {
        alert("Name cannot be empty.");
        return false;
    }

    if (rollno === "") {
        alert("Roll number cannot be empty.");
        return false;
    }

    if (address === "") {
        alert("Address cannot be empty.");
        return false;
    }

    if (!phonePattern.test(phone)) {
        alert("Enter a valid 10-digit phone number.");
        return false;
    }

    if (dob === "") {
        alert("Please enter your Date of Birth.");
        return false;
    }

    if (!gender) {
        alert("Please select your gender.");
        return false;
    }

    if (subjects.length === 0) {
        alert("Please select at least one subject.");
        return false;
    }

    if (country === "0") {
        alert("Please select your country.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}