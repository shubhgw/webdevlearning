let b1 = document.getElementById("b1");
let b2 = document.getElementById("b2");

function action(obj) {
  obj.target.style.backgroundColor = "pink";
}

// Method 1
b1.addEventListener(
  "click",
  action,
  //   action can be : click , hover, doubleclick, mouseover, mouseout, mouseup, mousedown, mousemove, rightclick- check mdn references for broder info about these
);

// // Method 2
b2.onclick = action;

// -----------------------------------------------------

const output = document.querySelector("#output");
function handleClick(e) {
  output.textContent += `You clicked on a ${e.currentTarget.tagName} element\n`;
}

const container = document.querySelector("#container");
container.addEventListener("click", handleClick);
