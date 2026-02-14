// User database for profiles
const userDatabase = {
  "@martinmok": {
    name: "Martin Mokgokong",
    handle: "@martinmok",
    bio: "Web developer passionate about modern technologies. Always learning and sharing my journey.",
    followers: "1.2K",
    following: "250",
    profilePhoto: "resources/profile-photo.jpg",
  },
  "@carsdaily": {
    name: "Cars Daily",
    handle: "@carsdaily",
    bio: "Daily car news and insights. Keeping enthusiasts informed about the latest trends.",
    followers: "45.2K",
    following: "125",
    profilePhoto: "resources/carprofile.jpeg",
  },
  "@alexchen": {
    name: "Alex Chen",
    handle: "@alexchen",
    bio: "UI/UX designer exploring the intersection of design and code. CSS enthusiast.",
    followers: "8.5K",
    following: "340",
    profilePhoto: "resources/img7.jpg",
  },
  "@designinspo": {
    name: "Design Inspiration",
    handle: "@designinspo",
    bio: "Daily design inspiration and tips for creating beautiful digital experiences.",
    followers: "32K",
    following: "445",
    profilePhoto: "resources/img8.jpg",
  },
};

// Hashtag Filtering Functionality
let activeFilter = null;

// Get all trend elements
const trendElements = document.querySelectorAll(".trend");
const tweets = document.querySelectorAll(".tweet");

// Add click event listeners to each trend
trendElements.forEach((trend) => {
  trend.addEventListener("click", function () {
    // Extract hashtag from trend-name
    const hashtag = this.querySelector(".trend-name").textContent;

    // Toggle filter: if clicking the same hashtag, clear the filter
    if (activeFilter === hashtag) {
      activeFilter = null;
      this.classList.remove("active");
      showAllTweets();
    } else {
      // Remove active class from previous trend
      document.querySelectorAll(".trend.active").forEach((el) => {
        el.classList.remove("active");
      });

      // Set new active filter
      activeFilter = hashtag;
      this.classList.add("active");
      filterTweetsByHashtag(hashtag);
    }
  });
});

// Function to filter tweets by hashtag
function filterTweetsByHashtag(hashtag) {
  tweets.forEach((tweet) => {
    const tweetText = tweet.querySelector(".tweet-text").textContent;

    // Check if tweet contains the hashtag
    if (tweetText.includes(hashtag)) {
      tweet.style.display = "flex";
    } else {
      tweet.style.display = "none";
    }
  });

  // Update feed header to show active filter
  updateFeedHeader();
}

// Function to show all tweets
function showAllTweets() {
  tweets.forEach((tweet) => {
    tweet.style.display = "flex";
  });

  // Update feed header
  updateFeedHeader();
}

// Function to update feed header text
function updateFeedHeader() {
  const feedHeader = document.querySelector(".feed-header");
  if (activeFilter) {
    feedHeader.textContent = `Posts with ${activeFilter}`;
  } else {
    feedHeader.textContent = "For you";
  }
}

// ============ SEARCH FUNCTIONALITY ============
const searchInput = document.querySelector(".search-input");
const searchResults = document.getElementById("searchResults");
const searchResultsList = document.querySelector(".search-results-list");

searchInput.addEventListener("input", function (e) {
  const searchTerm = e.target.value.toLowerCase().trim();

  if (searchTerm.length === 0) {
    searchResults.style.display = "none";
    return;
  }

  // Search through tweets and users
  const results = [];

  // Search in users
  Object.values(userDatabase).forEach((user) => {
    if (
      user.name.toLowerCase().includes(searchTerm) ||
      user.handle.toLowerCase().includes(searchTerm)
    ) {
      results.push({
        type: "user",
        ...user,
      });
    }
  });

  // Search in tweets
  tweets.forEach((tweet) => {
    const tweetHeader = tweet.querySelector(".tweet-header");
    const tweetText = tweet.querySelector(".tweet-text");
    const username = tweetHeader.querySelector(".username").textContent;
    const handle = tweetHeader.querySelector(".handle").textContent;
    const text = tweetText.textContent;

    if (
      username.toLowerCase().includes(searchTerm) ||
      handle.toLowerCase().includes(searchTerm) ||
      text.toLowerCase().includes(searchTerm)
    ) {
      results.push({
        type: "tweet",
        username,
        handle,
        text: text.substring(0, 100) + (text.length > 100 ? "..." : ""),
      });
    }
  });

  // Display results
  if (results.length === 0) {
    searchResultsList.innerHTML =
      '<div style="padding: 16px; color: #71767b;">No results found</div>';
  } else {
    searchResultsList.innerHTML = results
      .map((result) => {
        if (result.type === "user") {
          return `
        <div class="search-result-item" onclick="openUserProfile('${result.handle}')">
          <div class="search-result-avatar"></div>
          <div class="search-result-info">
            <div class="search-result-name">${result.name}</div>
            <div class="search-result-handle">${result.handle}</div>
          </div>
        </div>
      `;
        } else {
          return `
        <div class="search-result-item">
          <div class="search-result-avatar"></div>
          <div class="search-result-info">
            <div class="search-result-name">${result.username}</div>
            <div class="search-result-handle">${result.handle}</div>
            <div class="search-result-text">${result.text}</div>
          </div>
        </div>
      `;
        }
      })
      .join("");
  }

  searchResults.style.display = "block";
});

// Close search results when clicking outside
document.addEventListener("click", function (e) {
  if (!e.target.closest(".search-box")) {
    searchResults.style.display = "none";
  }
});

// ============ USER PROFILE FUNCTIONALITY ============
const profileModal = document.getElementById("profileModal");
const closeModalBtn = document.getElementById("closeModal");
const followBtn = document.getElementById("followBtn");
const profileName = document.getElementById("profileName");
const profileHandle = document.getElementById("profileHandle");
const profileBio = document.getElementById("profileBio");
const followersCount = document.getElementById("followersCount");
const followingCount = document.getElementById("followingCount");
const profileTweetsList = document.getElementById("profileTweetsList");

let currentUserHandle = null;
let followedUsers = new Set();

function openUserProfile(handle) {
  currentUserHandle = handle;
  const user = userDatabase[handle];

  if (!user) return;

  // Update profile modal
  profileName.textContent = user.name;
  profileHandle.textContent = user.handle;
  profileBio.textContent = user.bio;
  followersCount.textContent = user.followers;
  followingCount.textContent = user.following;

  // Update profile avatar with user's specific photo
  const profileAvatarImg = document.querySelector(".profile-avatar");
  profileAvatarImg.src = user.profilePhoto;

  // Update follow button
  if (followedUsers.has(handle)) {
    followBtn.textContent = "Following";
    followBtn.classList.add("following");
  } else {
    followBtn.textContent = "Follow";
    followBtn.classList.remove("following");
  }

  // Get user's tweets
  const userTweets = Array.from(tweets).filter(
    (tweet) => tweet.querySelector(".handle").textContent === handle,
  );

  if (userTweets.length === 0) {
    profileTweetsList.innerHTML =
      '<div style="padding: 16px; color: #71767b; text-align: center;">No tweets yet</div>';
  } else {
    profileTweetsList.innerHTML = userTweets
      .map((tweet) => {
        const tweetText = tweet.querySelector(".tweet-text").textContent;
        return `<div class="profile-tweet-item">${tweetText}</div>`;
      })
      .join("");
  }

  profileModal.style.display = "flex";
}

closeModalBtn.addEventListener("click", function () {
  profileModal.style.display = "none";
});

followBtn.addEventListener("click", function () {
  if (followedUsers.has(currentUserHandle)) {
    followedUsers.delete(currentUserHandle);
    followBtn.textContent = "Follow";
    followBtn.classList.remove("following");
  } else {
    followedUsers.add(currentUserHandle);
    followBtn.textContent = "Following";
    followBtn.classList.add("following");
  }
});

// Close modal when clicking outside
profileModal.addEventListener("click", function (e) {
  if (e.target === profileModal) {
    profileModal.style.display = "none";
  }
});

// Add click handlers to all usernames in tweets
function addProfileClickHandlers() {
  document.querySelectorAll(".username").forEach((username) => {
    username.style.cursor = "pointer";
    username.addEventListener("click", function (e) {
      e.stopPropagation();
      const handle = this.parentElement.querySelector(".handle").textContent;
      openUserProfile(handle);
    });
  });

  document.querySelectorAll(".handle").forEach((handle) => {
    handle.style.cursor = "pointer";
    handle.addEventListener("click", function (e) {
      e.stopPropagation();
      openUserProfile(this.textContent);
    });
  });
}

addProfileClickHandlers();
