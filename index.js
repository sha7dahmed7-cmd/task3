
const usersContainer = document.getElementById("usersContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const totalUsers = document.getElementById("totalUsers");
const searchInput = document.getElementById("searchInput");
const reloadBtn = document.getElementById("reloadBtn");

let users = [];

async function getUsers() {
    loading.style.display = "block";
    error.textContent = "";
    usersContainer.innerHTML = "";
    totalUsers.textContent = "Total Users: 0";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        users = await response.json();

        displayUsers(users);

    } catch (err) {
        error.textContent = "Something went wrong! Please try again.";
        console.log(err);

    } finally {
        loading.style.display = "none";
    }
}

function displayUsers(usersList) {
    usersContainer.innerHTML = "";

    totalUsers.textContent = `Total Users: ${usersList.length}`;

    if (usersList.length === 0) {
        usersContainer.innerHTML = "<p>No users found.</p>";
        return;
    }

    usersList.forEach(user => {
        const card = document.createElement("div");

        card.className = "user-card";

        card.innerHTML = `
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Username:</strong> ${user.username}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
        `;

        usersContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchValue)
    );

    displayUsers(filteredUsers);
});

reloadBtn.addEventListener("click", getUsers);

getUsers();
