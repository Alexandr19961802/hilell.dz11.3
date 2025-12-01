const img = document.getElementById("random-img");
const btn = document.getElementById("btn");

function randomImage() {
  const randomNum = Math.floor(Math.random() * 9) + 1; 
  img.src = `image/${randomNum}.jpg.jpg`; 
}

randomImage();

btn.addEventListener("click", randomImage);
