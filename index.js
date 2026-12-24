
const searchForm = document.getElementById("search-form");
const usernameInput = document.getElementById("user-input");
const errorMessage = document.getElementById("error-message");
const profileContainer = document.getElementById("profile-container");

const searchButton = searchForm.querySelector("button");

searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const username = usernameInput.value.trim();

    // Input validation
    if (username === "") {
        errorMessage.textContent = "Please enter a GitHub username";
        profileContainer.innerHTML = "";
        return;
    }

    // Clear previous results
    errorMessage.textContent = "";
    profileContainer.innerHTML = "";

    // Loading indicator
    searchButton.disabled = true;
    searchButton.textContent = "Searching...";

    try {

        // GitHub API request
        const apiUrl = `https://api.github.com/users/${encodeURIComponent(username)}`;

        const response = await fetch(apiUrl);

        // Check API response
        if (response.status === 404) {
            throw new Error("GitHub user not found");
        }

        if (!response.ok) {
            throw new Error("Something went wrong. Please try again.");
        }

        // Convert response into JSON
        const userData = await response.json();

        // Create profile card
        const profileCard = document.createElement("div");
        profileCard.className = "profile-card";

        // Profile image
        const avatar = document.createElement("img");
        avatar.src = userData.avatar_url;
        avatar.alt = `${userData.login}'s profile picture`;
        avatar.className = "profile-avatar";

        // Username
        const heading = document.createElement("h2");
        heading.textContent = userData.name || userData.login;

        // GitHub username
        const usernameText = document.createElement("p");
        usernameText.className = "github-username";
        usernameText.textContent = `@${userData.login}`;

        // Bio
        const bio = document.createElement("p");
        bio.className = "profile-bio";
        bio.textContent = userData.bio || "No bio available";

        // Statistics container
        const statsContainer = document.createElement("div");
        statsContainer.className = "profile-stats";

        // Repositories
        const repo = document.createElement("div");
        repo.className = "stat-item";

        const repoNumber = document.createElement("h3");
        repoNumber.textContent = userData.public_repos;

        const repoLabel = document.createElement("p");
        repoLabel.textContent = "Repositories";

        repo.appendChild(repoNumber);
        repo.appendChild(repoLabel);

        // Followers
        const follower = document.createElement("div");
        follower.className = "stat-item";

        const followerNumber = document.createElement("h3");
        followerNumber.textContent = userData.followers;

        const followerLabel = document.createElement("p");
        followerLabel.textContent = "Followers";

        follower.appendChild(followerNumber);
        follower.appendChild(followerLabel);

        // Following
        const following = document.createElement("div");
        following.className = "stat-item";

        const followingNumber = document.createElement("h3");
        followingNumber.textContent = userData.following;

        const followingLabel = document.createElement("p");
        followingLabel.textContent = "Following";

        following.appendChild(followingNumber);
        following.appendChild(followingLabel);

        // Add statistics to container
        statsContainer.appendChild(repo);
        statsContainer.appendChild(follower);
        statsContainer.appendChild(following);

        // GitHub profile link
        const link = document.createElement("a");
        link.href = userData.html_url;
        link.textContent = "View GitHub Profile";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "profile-link";

        // Add everything to profile card
        profileCard.appendChild(avatar);
        profileCard.appendChild(heading);
        profileCard.appendChild(usernameText);
        profileCard.appendChild(bio);
        profileCard.appendChild(statsContainer);
        profileCard.appendChild(link);

        // Display profile
        profileContainer.appendChild(profileCard);

        console.log("Profile loaded successfully");

    }

    catch (error) {

        errorMessage.textContent = error.message;

        console.error("Error:", error);

    }

    finally {

        searchButton.disabled = false;
        searchButton.textContent = "Search";

    }

});
