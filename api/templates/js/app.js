const API = "http://127.0.0.1:8000/api";

// LOGIN
function login() {
    fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            username: document.getElementById("username").value,
            password: document.getElementById("password").value
        })
    })
    .then(res => res.json())
    .then(data => {
        localStorage.setItem("token", data.access);
        window.location.href = "feed.html";
    });
}

// LOAD FEED
if (document.getElementById("feed")) {
    fetch(API + "/feed/", {
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }
    })
    .then(res => res.json())
    .then(posts => {
        let feed = document.getElementById("feed");
        posts.forEach(p => {
            feed.innerHTML += `
                <div class="post">
                    <b>${p.user}</b>
                    <img src="${p.image}" width="100%">
                    <p>${p.caption}</p>
                    <p>Likes: ${p.likes_count}</p>
                </div>
            `;
        });
    });
}

// CREATE POST
function createPost() {
    fetch(API + "/posts/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({
            image: document.getElementById("image").value,
            caption: document.getElementById("caption").value
        })
    })
    .then(() => location.reload());
}

// LOAD PROFILE
if (document.getElementById("username")) {
    fetch(API + "/me/", {
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }
    })
    .then(res => res.json())
    .then(user => {
        document.getElementById("username").innerText = user.username;
        document.getElementById("bio").value = user.bio;
    });
}

// UPDATE PROFILE
function updateProfile() {
    fetch(API + "/me/", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({
            bio: document.getElementById("bio").value
        })
    })
    .then(() => alert("Profile updated"));
}
