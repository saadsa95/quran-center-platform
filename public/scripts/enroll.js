const form = document.getElementById("enrollmentForm");
const message = document.getElementById("enrollmentMessage");

function setMessage(text, isError = false) {
  if (!message) return;
  message.textContent = text;
  message.classList.toggle("error", isError);
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(form).entries());
  try {
    await window.centerCloud.api("/api/applications", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    form.reset();
    setMessage("تم إرسال طلب التسجيل بنجاح.");
  } catch (error) {
    setMessage(error.message, true);
  }
});
