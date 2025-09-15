let steps = [];
let stepIndex = 0;

// Load steps.json
fetch("steps.json")
  .then(response => response.json())
  .then(data => {
    steps = data;
    drawBars(steps[0]);
  });

function drawBars(arr) {
  const container = document.getElementById("bars");
  container.innerHTML = "";
  arr.forEach(value => {
    let bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = value * 3 + "px";
    container.appendChild(bar);
  });
}

async function startVisualization() {
  for (let i = 0; i < steps.length; i++) {
    drawBars(steps[i]);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
}

