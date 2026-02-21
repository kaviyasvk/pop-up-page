const closeBtn = document.getElementById("closePopupBtn");
const overlay = document.querySelector(".popup-overlay");

closeBtn.addEventListener("click", () => {
  overlay.style.display = "none";
});
