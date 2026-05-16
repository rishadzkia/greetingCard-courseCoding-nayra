// Background Circles
const bgCircles = document.getElementById("bg-circles");

for (let i = 0; i < 15; i++) {

  const li = document.createElement("li");

  const size = Math.floor(Math.random() * 100) + 20;

  li.style.width = size + "px";
  li.style.height = size + "px";

  li.style.left = Math.floor(Math.random() * 100) + "%";

  li.style.animationDelay =
    Math.floor(Math.random() * 10) + "s";

  li.style.animationDuration =
    (Math.floor(Math.random() * 20) + 10) + "s";

  bgCircles.appendChild(li);
}

// Card Flip
const card = document.getElementById("mainCard");

card.addEventListener("click", () => {
  card.classList.toggle("is-flipped");
});

function flipBack() {
  card.classList.remove("is-flipped");
}

// Alert Message
function showMessage(text) {

  const alert = document.getElementById("custom-alert");

  alert.innerText = text;

  alert.classList.add("show");

  setTimeout(() => {
    alert.classList.remove("show");
  }, 3000);
}

// Copy Link
function copyLink() {

  const dummy = document.createElement("input");

  document.body.appendChild(dummy);

  dummy.value = window.location.href;

  dummy.select();

  document.execCommand("copy");

  document.body.removeChild(dummy);

  showMessage("Link profil disalin! 📋");
}