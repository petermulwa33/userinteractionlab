// Handle Button Clicks

// Function to change the background color when a button is clicked
function changeBackgroundColor() {
  // Implement the function to change background color
 const colors = [`black`, `blue`, `red`, `green`, `yellow`];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
}

// Function to reset the background color when the body is double-clicked
document.getElementById('changeColorButton').addEventListener('click', changeBackgroundColor);
function resetBackgroundColor() {
  // Implement the function to reset background color
  document.body.style.backgroundColor = 'white';
}

// Capture Keyboard Input

// Function to display the key pressed by the user
document.getElementById('resetColorButton').addEventListener('dblclick', resetBackgroundColor);
function displayKeyPress(event) {
  // Implement the function to display key pressed
document.getElementById('keyPressDisplay').textContent = `Key Pressed: ${event.key}`;
}

// Process Text Input

// Function to display user input in real-time
document.addEventListener('keydown', displayKeyPress);
function displayUserInput() {
  // Implement the function to display user input
const inputValue = document.getElementById('textInput').value;
    document.getElementById('inputDisplay').textContent = 'Real-time input: ' + inputValue;
}

// Attach Event Listeners
document.getElementById('textInput').addEventListener('input', displayUserInput);
function setupEventListeners() {
// Attach event listener to change background color when the button is clicked
  document
    .getElementById('changeColorButton')
    .addEventListener('click', changeBackgroundColor)
    document
        .getElementById('changeColorButton')
        .addEventListener('click', changeBackgroundColor);

    document
        .getElementById('resetColorButton')
        .addEventListener('dblclick', resetBackgroundColor);

  // Attach event listener to reset background color when the body is double-clicked
  document
    .getElementById('resetColorButton')
    .addEventListener('dblclick', resetBackgroundColor)
    document.addEventListener('keydown', displayKeyPress);

  // Attach event listener to display key pressed when a key is pressed down
  document.addEventListener('keydown', displayKeyPress)
    document.getElementById('textInput').addEventListener('input', displayUserInput);

  // Attach event listener to display user input in real-time as they type
  document.getElementById('textInput').addEventListener('input', displayUserInput)
    document.getElementById('integrateBtn').addEventListener('click', toggleIntegration);
}

// Initialize event listeners when the DOM is loaded
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', setupEventListeners)
if (typeof window !== '') {
    document.addEventListener('DOMContentLoaded', setupEventListeners);
}

module.exports = {
  changeBackgroundColor,
  resetBackgroundColor,
  displayKeyPress,
  displayUserInput,
  setupEventListeners};
};