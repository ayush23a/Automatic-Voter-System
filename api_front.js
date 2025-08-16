// API Call Function
async function sendToAPI(endpoint, file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`http://localhost:5500/${endpoint}`, {
    method: "POST",
    body: formData,
  });

  const result = await response.json();
  alert(result.result || result.message);
}

// Handle Click for Iris Verification
document
  .getElementById("irisVerification")
  .addEventListener("click", function () {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.onchange = () => sendToAPI("verify-iris", fileInput.files[0]);
    fileInput.click();
  });

// Handle Click for Face Scan Verification
document
  .getElementById("faceVerification")
  .addEventListener("click", function () {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.onchange = () => sendToAPI("verify-face", fileInput.files[0]);
    fileInput.click();
  });

// Handle Click for Fingerprint Verification
document
  .getElementById("fingerprintVerification")
  .addEventListener("click", function () {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.onchange = () =>
      sendToAPI("verify-fingerprint", fileInput.files[0]);
    fileInput.click();
  });
