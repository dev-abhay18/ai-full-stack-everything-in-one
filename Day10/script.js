let button = document.getElementById("loadBtn");
let usersDiv = document.getElementById("users");
let status = document.getElementById("status");

button.addEventListener("click", async function() {

    status.textContent = "Loading users...";
    usersDiv.innerHTML = "";
    button.disabled = true;

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Unable to load users");
        }

        let users = await response.json();

        users.forEach(user => {

            let card = document.createElement("div");

            let name = document.createElement("h2");
            name.textContent = user.name;

            let email = document.createElement("p");
            email.textContent = user.email;

            let city = document.createElement("p");
            city.textContent = user.address.city;

            card.append(name, email, city);

            usersDiv.appendChild(card);

        });

        status.textContent = "Users loaded successfully!";

    } catch (error) {

        status.textContent = error.message;

    } finally {

        button.disabled = false;

    }

});