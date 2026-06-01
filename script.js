const dogs = [
  "https://practicum-content.s3.us-west-1.amazonaws.com/frontend-developer/functions/moved_dog-1.jpg",
  "https://practicum-content.s3.us-west-1.amazonaws.com/frontend-developer/functions/moved_dog-2.jpg",
  "https://practicum-content.s3.us-west-1.amazonaws.com/frontend-developer/functions/moved_dog-3.jpg",
  "https://practicum-content.s3.us-west-1.amazonaws.com/frontend-developer/functions/moved_dog-4.jpg",
  "https://practicum-content.s3.us-west-1.amazonaws.com/frontend-developer/functions/moved_dog-5.jpg",
  "https://practicum-content.s3.us-west-1.amazonaws.com/frontend-developer/functions/moved_dog-6.jpg",
];

const dogElement = document.querySelector("#dog");
const buttonElement = document.querySelector("button");

const getRandomArrId = function(arrLength) {
  return Math.floor(Math.random() * arrLength);
}

const procrastinate = function() {
  dogElement.style.backgroundImage = `url(${dogs[getRandomArrId(dogs.length)]})`;
}

buttonElement.addEventListener("click", procrastinate);
