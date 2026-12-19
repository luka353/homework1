const word = prompt("შეიყვანეთ სიტყვა:");

if (word) {
  localStorage.setItem("savedWord", word);
}

const paragraph = document.createElement("p");
const savedWord = localStorage.getItem("savedWord");

paragraph.textContent = savedWord ? savedWord : "სიტყვა არ არის შენახული.";
document.body.appendChild(paragraph);