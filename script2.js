document.addEventListener("DOMContentLoaded", function () {
  // User Login
  const loginModal = document.getElementById("loginModal");
  const loginBtn = document.getElementById("loginBtn");
  const closeModal = document.querySelector(".close");
  const loginBox = document.getElementById("loginBox");
  const userProfile = document.getElementById("userProfile");

  loginBtn.addEventListener("click", () => {
    loginModal.style.display = "block";
  });

  closeModal.addEventListener("click", () => {
    loginModal.style.display = "none";
  });

  document.getElementById("submitLogin").addEventListener("click", function () {
    let username = document.getElementById("username").value;
    let userId = Math.floor(Math.random() * 1000000);

    document.getElementById("profileName").innerText = username;
    document.getElementById("profileID").innerText = userId;

    loginModal.style.display = "none";
    loginBox.style.display = "none";
    userProfile.style.display = "flex";
  });

  // document.getElementById("logoutBtn").addEventListener("click", function () {
  //   loginBox.style.display = "block";
  //   userProfile.style.display = "none";
  // });

  // Simulate Voter Card Scan
  document.getElementById("scanIcon").addEventListener("click", function () {
    let age = Math.floor(Math.random() * 70) + 18;
    let message = `Age: ${age}\n`;

    if (age >= 60) {
      message += "Face Verification Required";
      document.getElementById("irisVerification").style.display = "none";
      document.getElementById("fingerprintVerification").style.display = "none";
    } else {
      message += "Iris & Fingerprint Verification Required";
      document.getElementById("faceVerification").style.display = "none";
    }

    document.getElementById("verificationMessage").innerText = message;
    document.getElementById("verificationPopup").style.display = "block";
  });

  document.getElementById("closePopup").addEventListener("click", function () {
    document.getElementById("verificationPopup").style.display = "none";
  });
});


// Function to send image file to FastAPI API
async function sendToAPI(endpoint) {
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";

  fileInput.onchange = async () => {
    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      alert(result.result || result.message);
    } catch (error) {
      alert("Error communicating with server: " + error.message);
    }
  };

  fileInput.click(); // Trigger file selection
}

// Add click listeners to images for ML verification
document.getElementById("faceVerification").addEventListener("click", () => {
  sendToAPI("http://localhost:8000/verify-face/");
});

document.getElementById("irisVerification").addEventListener("click", () => {
  sendToAPI("http://localhost:8000/verify-iris/");
});

document.getElementById("fingerprintVerification").addEventListener("click", () => {
  sendToAPI("http://localhost:8000/verify-fingerprint/");
});


// logout button

document.getElementById("loginBtn").addEventListener("click", function () {
  window.location.href = "login.html"; // Change this to your target HTML file
});
// Array of election facts
const facts = [
  "India is the world's largest democracy with over 900 million eligible voters.",
  "The Election Commission of India was established on January 25, 1950.",
  "Electronic Voting Machines (EVMs) were first introduced in India in 1982.",
  "The minimum age to vote in India is 18 years.",
  "The first general elections in India were held in 1951-52.",
  "VVPAT systems were introduced in 2013 to verify votes cast.",
];

let currentFactIndex = 0;
const factsTrack = document.querySelector('.facts-track');

// Function to update facts
function updateFacts() {
  // Duplicate facts to ensure smooth infinite scroll
  const duplicatedFacts = [...facts, ...facts];
  factsTrack.innerHTML = duplicatedFacts.map(fact => `<p class="fact">${fact}</p>`).join('');
}

// Initial load
updateFacts();

// Restart animation when it completes
factsTrack.addEventListener('animationend', () => {
  factsTrack.style.animation = 'none';
  factsTrack.offsetHeight; // Trigger reflow
  factsTrack.style.animation = 'scrollHorizontal 20s linear infinite';
});