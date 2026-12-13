
const API_URL = "https://dummyjson.com/users";

let allUsers = [];
let filteredUsers = [];
let currentPage = 1;
const usersPerPage = 10;

// DOM Elements
const userContainer = document.getElementById("userContainer");
const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortOption = document.getElementById("sortOption");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

const totalUsers = document.getElementById("totalUsers");
const maleUsers = document.getElementById("maleUsers");
const femaleUsers = document.getElementById("femaleUsers");

const refreshBtn = document.getElementById("refreshBtn");
const userModal = document.getElementById("userModal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

// Fetch Users
async function fetchUsers() {
    userContainer.innerHTML = "<p>Loading users...</p>";

    try {
        const response = await fetch(API_URL + "?limit=0");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        allUsers = data.users;

        displayStatistics();
        populateDepartments();
        applyFilters();

    } catch (error) {
        userContainer.innerHTML =
            "<p>Unable to load users. Please try again.</p>";

        console.error(error);
    }
}

// Statistics
function displayStatistics() {
    totalUsers.textContent = allUsers.length;

    maleUsers.textContent =
        allUsers.filter(user => user.gender === "male").length;

    femaleUsers.textContent =
        allUsers.filter(user => user.gender === "female").length;
}

// Department Filter Options
function populateDepartments() {
    const departments = [
        ...new Set(allUsers.map(user => user.company.department))
    ];

    departmentFilter.innerHTML =
        '<option value="">All Departments</option>';

    departments.forEach(department => {
        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);
    });
}

// Apply Search, Filters and Sorting
function applyFilters() {
    let users = [...allUsers];

    const search = searchInput.value.toLowerCase();
    const gender = genderFilter.value;
    const age = ageFilter.value;
    const department = departmentFilter.value;
    const sort = sortOption.value;

    // Search by first name and last name
    users = users.filter(user =>
        user.firstName.toLowerCase().includes(search) ||
        user.lastName.toLowerCase().includes(search)
    );

    // Gender Filter
    if (gender) {
        users = users.filter(user => user.gender === gender);
    }

    // Age Filter
    if (age === "above") {
        users = users.filter(user => user.age > 30);
    } else if (age === "below") {
        users = users.filter(user => user.age < 30);
    }

    // Department Filter
    if (department) {
        users = users.filter(user =>
            user.company.department === department
        );
    }

    // Sorting
    if (sort === "nameAsc") {
        users.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );
    } else if (sort === "nameDesc") {
        users.sort((a, b) =>
            b.firstName.localeCompare(a.firstName)
        );
    } else if (sort === "ageAsc") {
        users.sort((a, b) => a.age - b.age);
    } else if (sort === "ageDesc") {
        users.sort((a, b) => b.age - a.age);
    }

    filteredUsers = users;
    currentPage = 1;

    displayUsers();
}

// Display User Cards
function displayUsers() {
    userContainer.innerHTML = "";

    const start = (currentPage - 1) * usersPerPage;
    const end = start + usersPerPage;

    const currentUsers = filteredUsers.slice(start, end);

    if (currentUsers.length === 0) {
        userContainer.textContent = "No users found.";
        pageNumber.textContent = "Page 0";
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
    }

    currentUsers.forEach(user => {

        const card = document.createElement("div");
        card.className = "user-card";

        card.innerHTML = `
            <img src="${user.image}" alt="User Profile">

            <h3>${user.firstName} ${user.lastName}</h3>

            <p><strong>ID:</strong> ${user.id}</p>
            <p><strong>Age:</strong> ${user.age}</p>
            <p><strong>Gender:</strong> ${user.gender}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>

            <p><strong>Address:</strong>
            ${user.address.address}, ${user.address.city}</p>

            <p><strong>Company:</strong>
            ${user.company.name}</p>

            <button class="details-btn">View Details</button>
        `;

        const detailsButton = card.querySelector(".details-btn");

        detailsButton.addEventListener("click", () => {
            showUserDetails(user);
        });

        userContainer.appendChild(card);
    });

    updatePagination();
}

// Pagination
function updatePagination() {
    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    pageNumber.textContent =
        `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// Previous Page
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        displayUsers();
    }
});

// Next Page
nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPage < totalPages) {
        currentPage++;
        displayUsers();
    }
});

// View User Details
function showUserDetails(user) {
    modalDetails.innerHTML = `
        <h2>${user.firstName} ${user.lastName}</h2>

        <img src="${user.image}"
        alt="Profile"
        width="100">

        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Age:</strong> ${user.age}</p>
        <p><strong>Gender:</strong> ${user.gender}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Address:</strong>
        ${user.address.address}, ${user.address.city},
        ${user.address.state}, ${user.address.postalCode}</p>

        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><strong>Department:</strong>
        ${user.company.department}</p>
        <p><strong>Job Title:</strong> ${user.company.title}</p>
    `;

    userModal.style.display = "flex";
}

// Close Modal
closeModal.addEventListener("click", () => {
    userModal.style.display = "none";
});

userModal.addEventListener("click", event => {
    if (event.target === userModal) {
        userModal.style.display = "none";
    }
});

// Search Event
searchInput.addEventListener("input", applyFilters);

// Filter Events
genderFilter.addEventListener("change", applyFilters);
ageFilter.addEventListener("change", applyFilters);
departmentFilter.addEventListener("change", applyFilters);

// Sorting Event
sortOption.addEventListener("change", applyFilters);

// Refresh Button
refreshBtn.addEventListener("click", fetchUsers);

// Initial API Call
fetchUsers();
