const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
  if (inputBox.value.trim() === '') {
    alert("You must write something");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; // ×
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData();
}

listContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

// ✏️ Double-click to edit task
listContainer.addEventListener("dblclick", function (e) {
  if (e.target.tagName === "LI" && !e.target.classList.contains("checked")) {
    let li = e.target;
    let originalText = li.firstChild.textContent;

    // Create input element
    let input = document.createElement("input");
    input.type = "text";
    input.value = originalText;
    input.style.width = "80%";
    input.style.border = "none";
    input.style.outline = "none";
    input.style.fontSize = "16px";

    // Replace content
    li.innerHTML = '';
    li.appendChild(input);
    input.focus();

    input.addEventListener("blur", () => {
      if (input.value.trim() !== '') {
        li.innerHTML = input.value;
      } else {
        li.innerHTML = originalText;
      }

      let span = document.createElement("span");
      span.innerHTML = "\u00d7";
      li.appendChild(span);
      saveData();
    });

    // Also save on Enter key
    input.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        input.blur(); // triggers blur event to save
      }
    });
  }
});

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
}
showTask();
