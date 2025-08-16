



const authPopup = document.getElementById("authPopup");
const authTitle = document.getElementById("authTitle");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

// Show Login Popup
document.querySelector(".login-btn").addEventListener("click", () => {
  authTitle.innerText = "Login";
  loginForm.style.display = "block";
  signupForm.style.display = "none";
  authPopup.classList.add("active");
});

// Show Signup Popup
document.querySelector(".signup-btn").addEventListener("click", () => {
  authTitle.innerText = "Sign Up";
  loginForm.style.display = "none";
  signupForm.style.display = "block";
  authPopup.classList.add("active");
});

// Close popup
function closeAuthPopup() {
  authPopup.classList.remove("active");
}

// Toggle Login ↔ Sign Up
function toggleAuthMode() {
  if (authTitle.innerText === "Login") {
    authTitle.innerText = "Sign Up";
    loginForm.style.display = "none";
    signupForm.style.display = "block";
  } else {
    authTitle.innerText = "Login";
    loginForm.style.display = "block";
    signupForm.style.display = "none";
  }
}

// Signup Handler
async function handleSignup() {
  const name = document.querySelector('#signupForm input[placeholder="Full Name"]').value;
  const email = document.querySelector('#signupForm input[placeholder="Email"]').value;
  const password = document.querySelector('#signupForm input[placeholder="Create Password"]').value;

  try {
    const res = await fetch("http://localhost:3001/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    if (res.ok) {
      alert("Signup successful!");
      closeAuthPopup();
    } else {
      alert(data.error || "Signup failed");
    }
  } catch (err) {
    alert("Network error");
    console.error(err);
  }
}

// Login Handler
async function handleLogin() {
  const email = document.querySelector('#loginForm input[placeholder="Email"]').value;
  const password = document.querySelector('#loginForm input[placeholder="Password"]').value;

  try {
    const res = await fetch("http://localhost:3001/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      alert("Login successful! Welcome, " + data.name);
      closeAuthPopup();

      // Hide login/signup buttons
      document.querySelector(".login-btn").style.display = "none";
      document.querySelector(".signup-btn").style.display = "none";

      // Show profile info
      const profileInfo = document.getElementById("profileInfo");
      const profileName = document.getElementById("profileName");
      const profileImage = document.getElementById("profileImage");       // navbar image
      const dropdownImg = document.getElementById("dropdownImg");         // dropdown image
      const dropdownName = document.getElementById("dropdownName");       // dropdown name

      profileInfo.style.display = "flex";

      const defaultImg = "https://www.w3schools.com/howto/img_avatar.png";
      const userImg = data.picture || defaultImg;

     // Store user info in localStorage
localStorage.setItem("loggedInUser", JSON.stringify({
  name: data.name,
  picture: userImg
}));

// Update UI
profileName.innerText = data.name || "User";
profileImage.src = userImg;
dropdownImg.src = userImg;
dropdownName.innerText = data.name || "User";


    } else {
      alert(data.error || "Login failed");
    }
  } catch (err) {
    alert("Network error");
    console.error(err);
  }
}

document.getElementById("logoutBtn").addEventListener("click", () => {
  // 🗑 Remove user info from localStorage
  localStorage.removeItem("loggedInUser");

  // 👇 Reset UI
  document.querySelector(".login-btn").style.display = "inline-block";
  document.querySelector(".signup-btn").style.display = "inline-block";
  document.getElementById("profileInfo").style.display = "none";
});



window.addEventListener("DOMContentLoaded", () => {
  const storedUser = localStorage.getItem("loggedInUser");
  if (storedUser) {
    const user = JSON.parse(storedUser);

    // Hide login/signup
    document.querySelector(".login-btn").style.display = "none";
    document.querySelector(".signup-btn").style.display = "none";

    // Show profile info
    const profileInfo = document.getElementById("profileInfo");
    const profileName = document.getElementById("profileName");
    const profileImage = document.getElementById("profileImage");
    const dropdownImg = document.getElementById("dropdownImg");
    const dropdownName = document.getElementById("dropdownName");

    profileInfo.style.display = "flex";
    profileName.innerText = user.name || "User";
    profileImage.src = user.picture;
    dropdownImg.src = user.picture;
    dropdownName.innerText = user.name || "User";
  }
});
