
const loggedInUser = sessionStorage.getItem("loggedInUser");
const storedUser = localStorage.getItem("user");

if (!loggedInUser || !storedUser) {
    window.location.href = "login.html";
} else {

    const user = JSON.parse(storedUser);

    if (loggedInUser !== user.username) {
        sessionStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
    } else {

        document.getElementById("welcome").textContent =
            "Welcome, " + user.fullName + "!";

        document.getElementById("userDetails").innerHTML =
            "<p><strong>Username:</strong> " + user.username + "</p>" +
            "<p><strong>Email:</strong> " + user.email + "</p>";
    }
}

document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("loggedInUser");

    alert("You have logged out successfully!");

    window.location.href = "login.html";
});
