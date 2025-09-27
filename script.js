const display = document.getElementById("display");
let current = "0";

function updateDisplay() {
  display.textContent = current;
}

// Handle numbers
document.querySelectorAll(".num").forEach(btn => {
  btn.addEventListener("click", () => {
    if (current === "0") current = btn.textContent;
    else current += btn.textContent;
    updateDisplay();
  });
});

// Handle operators
document.querySelectorAll(".op").forEach(btn => {
  btn.addEventListener("click", () => {
    current += btn.getAttribute("data-op");
    updateDisplay();
  });
});

// Equals
document.querySelector(".equals").addEventListener("click", () => {
  try {
    current = eval(current).toString();
  } catch {
    current = "Error";
  }
  updateDisplay();
});

// Clear
document.querySelector("[data-action='clear']").addEventListener("click", () => {
  current = "0";
  updateDisplay();
});

// Delete last
document.querySelector("[data-action='delete']").addEventListener("click", () => {
  current = current.slice(0, -1) || "0";
  updateDisplay();
});

updateDisplay();
