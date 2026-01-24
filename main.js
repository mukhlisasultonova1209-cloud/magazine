let hearts = document.querySelectorAll(".heart i");

hearts.forEach(function(heart){
 heart.addEventListener("click", function () {
  heart.classList.toggle("fa-solid");
  heart.classList.toggle("fa-regular");
});
})





let regular = document.querySelector(".r_heart i");

regular.addEventListener("click", function () {
  regular.classList.toggle("fa-solid");
  regular.classList.toggle("fa-regular");
});

