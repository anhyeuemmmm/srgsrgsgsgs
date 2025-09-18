const heartGroup = document.getElementById("heartGroup");
const imgUrls = [
  "img/Anh (1).jpg", "img/Anh (2).jpg", "img/Anh (3).jpg", "img/Anh (4).jpg",
  "img/Anh (5).jpg", "img/Anh (6).jpg", "img/Anh (7).jpg", "img/Anh (8).jpg",
  "img/Anh (9).jpg", "img/Anh (10).jpg", "img/Anh (11).jpg", "img/Anh (12).jpg",
  "img/Anh (13).jpg", "img/Anh (14).jpg", "img/Anh (15).jpg", "img/Anh (16).jpg",
  // 👉 thêm link ảnh của bạn vào đây
];

/* tạo điểm trái tim */
const heartPoints = [];
const scale = 18;
for (let t = 0; t < Math.PI * 2; t += 0.25) {
  const x = 16 * Math.sin(t) ** 3;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  heartPoints.push({ x, y });
}

/* hiển thị ảnh */
heartPoints.forEach((point, i) => {
  setTimeout(() => {
    const img = document.createElement("img");
    img.src = imgUrls[i % imgUrls.length];
    img.style.left = `calc(50% + ${point.x * scale}px - 30px)`;
    img.style.top = `calc(50% - ${point.y * scale}px - 30px)`;
    heartGroup.appendChild(img);
    setTimeout(() => img.classList.add("show"), 50);
  }, i * 200); // delay mỗi ảnh
});

/* nền sao */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];
  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5,
      d: Math.random() * 0.5
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  for (let s of stars) {
    ctx.moveTo(s.x, s.y);
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2, true);
  }
  ctx.fill();
  updateStars();
}

function updateStars() {
  for (let s of stars) {
    s.y += s.d;
    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }
  }
}

function animateStars() {
  drawStars();
  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resize);
resize();
animateStars();

/* ------------------ CHỮ RƠI ------------------ */
const fallingTextContainer = document.getElementById("fallingText");
const messages = ["❤️", "Yêu em", "Anh nhớ em", "💖", "Mãi bên nhau"];

function createFallingText() {
  const span = document.createElement("span");
  span.classList.add("falling");
  span.innerText = messages[Math.floor(Math.random() * messages.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.fontSize = 16 + Math.random() * 24 + "px";
  span.style.animationDuration = 3 + Math.random() * 4 + "s";
  fallingTextContainer.appendChild(span);

  setTimeout(() => {
    span.remove();
  }, 8000);
}

setInterval(createFallingText, 500);