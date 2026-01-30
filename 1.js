const counter = document.getElementById("counter");
const button = document.getElementById("btn");
const buttonneg = document.getElementById("btnneg");
const zero = document.getElementById("zero");

let count = 0;

button.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});

buttonneg.addEventListener("click", () =>{
  count--;
  counter.textContent = count;
});
zero.addEventListener("click", () => {
  count =0;
  counter.textContent =0;
});
