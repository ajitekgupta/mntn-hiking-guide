// Scroll down jump (no animation)
document.querySelector(".scroll-down a").addEventListener("click", (e) => {
  e.preventDefault();
  const target = document.querySelector("#section1");
  if (target) {
    target.scrollIntoView({ behavior: "auto" }); // plain jump
  }
});
