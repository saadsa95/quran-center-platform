const form = document.getElementById("registerForm");
const message = document.getElementById("registerMessage");

function setMessage(text, isError = false) {
  if (!message) return;
  message.textContent = text;
  message.classList.toggle("error", isError);
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await window.centerCloud.api("/api/register", { method: "POST", body: "{}" });
  } catch (error) {
    setMessage(error.message, true);
  }
});
