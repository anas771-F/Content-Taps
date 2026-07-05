let taps = document.querySelectorAll(".taps li");
let tapsArray = Array.from(taps);
// console.log(tapsArray)

let divs = document.querySelectorAll(".content >div");
let divArray = Array.from(divs);
// console.log(tapsArray)

tapsArray.forEach((ele) => {
  ele.addEventListener("click", (e) => {
    tapsArray.forEach((e) => {
      e.classList.remove("active");
    });
    e.currentTarget.classList.add("active");
    // console.log(e.currentTarget.dataset.set);
    divArray.forEach((div) => {
      div.style.display = "none";
    });
    document.querySelector(e.currentTarget.dataset.cont).style.display =
      "block";
  });
});
