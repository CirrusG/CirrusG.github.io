function hide () {
  const domino = document.getElementById("domino");
  const button = document.getElementById("hideToggle");

  if (domino.style.display === "none") {
    domino.style.display = "block";
    button.textContent = "HIDE";
  }else {
    domino.style.display = "none";
    button.textContent = "SHOW";
  }
}
function appendToDisplay(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = '';
}

function calculateResult() {
    const display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
    }
}
