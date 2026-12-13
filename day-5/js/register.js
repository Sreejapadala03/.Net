
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!fullName || !username || !email || !password || !confirmPassword) {
        message.textContent = "Please fill all the fields!";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters!";
        message.style.color = "red";
        return;
    }

    const existingUser = localStorage.getItem("user");

    if (existingUser) {
        const oldUser = JSON.parse(existingUser);

        if (oldUser.username === username) {
            message.textContent = "Username already exists!";
            message.style.color = "red";
            return;
        }
    }

    const user = {
        fullName: fullName,
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    message.textContent = "Registration successful!";
    message.style.color = "green";

    setTimeout(function() {
        window.location.href = "login.html";
    }, 1000);
});
