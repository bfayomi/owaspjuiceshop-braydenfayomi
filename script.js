function validateLogin(email, password) {

    if (!email.includes("@")) {
        return "Email must contain '@'.";
    }

    if (password.length < 8) {
        return "Password must be at least 8 characters long.";
    }

    return "valid";
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    if (!email || !password) {
        message.textContent = "Fields cannot be empty.";
        return;
    }

    const result = validateLogin(email, password);

    if (result !== "valid") {
        message.innerHTML = result;
        return;
    }

    message.textContent = "Welcome " + email;
});