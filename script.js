const sliderContainer = document.getElementById("slider");
const nextButton = document.getElementById("nextBtn");
const prevButton = document.getElementById("prevBtn");
const dots = document.querySelectorAll(".dot");

console.log(sliderContainer);
const image = document.createElement("img");
sliderContainer.appendChild(image);
console.log(sliderContainer);

// Step1: Image Array
const images = [
  "Assets/img/house.jpg",
  "Assets/img/house1.jpg",
  "Assets/img/house2.jpg",
];
let currentIndex = 0;

// Step2: Display Image
image.className = "img";
const showImage = (index) => {
  image.classList.remove("show");

  setTimeout(() => {
    image.src = images[index];
    image.classList.add("show");
  }, 300);
};

showImage(currentIndex);
// image.src = images[currentIndex];
// for(currentIndex = 0; currentIndex < images.length; currentIndex++){
// }
// function to get previous images

const previous = () => {
  //Increment Index
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  //   console.log(currentIndex)
  showImage(currentIndex);
};

// function to get next images
const next = () => {
  //Increment Index
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  //   console.log(currentIndex)
  showImage(currentIndex);
};

prevButton.addEventListener("click", previous);
nextButton.addEventListener("click", next);

// Navigation dots for carousel

for (let i = 0; i < images.length; i++) {
  let currentValue = Number(dots[i].getAttribute("value"));
  dots[i].addEventListener("click", () => {
    for (let j = 0; j < images.length; j++) {
      dots[j].classList.remove("active");
    }
    dots[i].classList.add("active");
    image.src = images[currentValue];
  });
}

let auto = setInterval(next, 3000);

sliderContainer.addEventListener("mouseenter", () => {
   clearInterval(auto);
});

sliderContainer.addEventListener("mouseleave", () => {
  auto = setInterval(next, 3000);
});

