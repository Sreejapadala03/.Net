
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        message.textContent = "Please enter username and password!";
        message.style.color = "red";
        return;
    }

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
        message.textContent = "Please register first!";
        message.style.color = "red";
        return;
    }

    const user = JSON.parse(storedUser);

    if (username === user.username && password === user.password) {

        sessionStorage.setItem("loggedInUser", user.username);

        message.textContent = "Login successful!";
        message.style.color = "green";

        window.location.href = "home.html";

    } else {
        message.textContent = "Invalid username or password!";
        message.style.color = "red";
    }
});
