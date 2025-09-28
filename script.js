const wordInput = document.getElementById("wordInput");
const addWordBtn = document.getElementById("addWordBtn");
const listDiv = document.getElementById("list");
const startMeaningBtn = document.getElementById("startMeaningBtn");
const clearListBtn = document.getElementById("clearListBtn");
const meaningSection = document.getElementById("meaningSection");
const currentWordEl = document.getElementById("currentWord");
const meaningInput = document.getElementById("meaningInput");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const jsonPreview = document.getElementById("jsonPreview");
const downloadBtn = document.getElementById("downloadBtn");
const copyBtn = document.getElementById("copyBtn");
const copyMsg = document.getElementById("copyMsg");

let words = [];
let dict = {};
let currentIndex = 0;

function updateList() {
  listDiv.innerHTML = "";
  words.forEach((w, i) => {
    const row = document.createElement("div");
    row.textContent = w;
    listDiv.appendChild(row);
  });
}

function updateJson() {
  jsonPreview.textContent = JSON.stringify(dict, null, 2);
}

function addWord() {
  const word = wordInput.value.trim();
  if (word && !words.includes(word)) {
    words.push(word);
    updateList();
  }
  wordInput.value = "";
}

addWordBtn.addEventListener("click", addWord);
wordInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addWord();
});

clearListBtn.addEventListener("click", () => {
  words = [];
  dict = {};
  updateList();
  updateJson();
});

startMeaningBtn.addEventListener("click", () => {
  if (words.length === 0) {
    alert("Avval so‘z qo‘shing!");
    return;
  }
  meaningSection.style.display = "block";
  currentIndex = 0;
  showCurrentWord();
});

function showCurrentWord() {
  const word = words[currentIndex];
  currentWordEl.textContent = `So‘z: ${word}`;
  meaningInput.value = dict[word] || "";
  updateJson();
}

function saveMeaning() {
  const word = words[currentIndex];
  dict[word] = meaningInput.value.trim();
  updateJson();
}

nextBtn.addEventListener("click", () => {
  saveMeaning();
  if (currentIndex < words.length - 1) {
    currentIndex++;
    showCurrentWord();
  }
});

prevBtn.addEventListener("click", () => {
  saveMeaning();
  if (currentIndex > 0) {
    currentIndex--;
    showCurrentWord();
  }
});

meaningInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    saveMeaning();
    if (currentIndex < words.length - 1) {
      currentIndex++;
      showCurrentWord();
    }
  }
});

downloadBtn.addEventListener("click", () => {
  saveMeaning();
  const blob = new Blob([JSON.stringify(dict, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "lugat.json";
  a.click();
  URL.revokeObjectURL(url);
});

copyBtn.addEventListener("click", () => {
  saveMeaning();
  navigator.clipboard.writeText(jsonPreview.textContent).then(() => {
    copyMsg.style.display = "inline";
    setTimeout(() => copyMsg.style.display = "none", 1500);
  });
});