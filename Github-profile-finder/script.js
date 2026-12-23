const usernameInput = document.querySelector("#username");
const searchBtn = document.querySelector("#searchBtn");
const profile = document.querySelector("#profile");
const message = document.querySelector("#message");

async function findUser() {
  const username = usernameInput.value.trim();

  profile.replaceChildren();

  if (!username) {
    message.textContent = "Please enter a username!";
    return;
  }

  message.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`
    );

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? "User not found!"
          : "Something went wrong!"
      );
    }

    const user = await response.json();

    message.textContent = "";

    const avatar = document.createElement("img");
    avatar.src = user.avatar_url;
    avatar.alt = `${user.login}'s profile photo`;

    const name = document.createElement("h2");
    name.textContent = user.name || user.login;

    const bio = document.createElement("p");
    bio.textContent = user.bio || "No bio available.";

    const stats = document.createElement("p");
    stats.textContent =
      `Followers: ${user.followers} | Following: ${user.following}`;

    const repos = document.createElement("p");
    repos.textContent = `Public Repositories: ${user.public_repos}`;

    const link = document.createElement("a");
    link.href = user.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Visit GitHub Profile";

    profile.append(avatar, name, bio, stats, repos, link);

  } catch (error) {
    message.textContent = error.message;
  }
}

searchBtn.addEventListener("click", findUser);

usernameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    findUser();
  }
});