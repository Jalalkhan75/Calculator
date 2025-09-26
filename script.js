let display = document.getElementById("input");
let buttons = document.querySelectorAll("button");

buttons.forEach((val) => {
  val.addEventListener("click", (e) => {
    if (val.textContent === "Del") {
      display.value = display.value.slice(0, -1);
    } else if (val.textContent === "AC") {
      display.value = "";
    } else if (val.textContent === "=") {
      if (display.value.trim() !== "") {
        display.value = eval(display.value);
      }
    } else {
      display.value += val.innerHTML;
    }
  });
});
