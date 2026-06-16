const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearBtn = document.getElementById("clearBtn");
const history = document.getElementById("history");
const result = document.getElementById("result");

let lastOperation = "+";

 function getNumbers() {

      if (num1.value.trim() === "" || num2.value.trim() === "") {
         result.textContent = "Enter both numbers";
         return null;
      }
   
        const number1 = Number(num1.value);
        const number2 = Number(num2.value);

        if (isNaN(number1) || isNaN(number2)) {
            result.textContent = "Enter valid numbers";
            return null;
        }
     return { number1, number2 };
  } 

  function addToHistory(text) {
   const lastItem = history.lastElementChild;

   if (
      lastItem &&
      lastItem.querySelector("span").textContent === text
   ) {
      return;
   }

   const li = createHistoryItem(text);

   history.appendChild(li);

   saveHistory();
  }

  function createHistoryItem(text) {
   const li = document.createElement("li");

   const span = document.createElement("span");
   span.textContent = text;

   const deleteBtn = document.createElement("button");
   deleteBtn.textContent = "🗑";

   deleteBtn.addEventListener("click", () => {
      li.remove();
      saveHistory();
   });

   li.appendChild(span);
   li.appendChild(deleteBtn);
   return li;

  }

  function saveHistory() {
   const items = [];

   const historyItems = history.querySelectorAll("li");

   for (let i = 0; i < historyItems.length; i++) {
      items.push(historyItems[i].querySelector("span").textContent);
   }

   localStorage.setItem("calculatorHistory", JSON.stringify(items)); // save data in browser
 }


  function loadHistory() {
   const savedHistory = 
      JSON.parse(localStorage.getItem("calculatorHistory")) || [];

   for (let i = 0; i < savedHistory.length; i++) {
      const li = createHistoryItem(savedHistory[i]);
      history.appendChild(li);

   }  
  }

  function calculate(operation) {
   const numbers = getNumbers();

   if (!numbers) return;

   const { number1, number2 } = numbers

   let resultValue;

   switch (operation) {
     case "+":
        resultValue = number1 + number2;
        break;

     case "-":
        resultValue = number1 - number2;
        break;

     case "*":
        resultValue = number1 * number2;
        break;

     case "/":
        if (number2 === 0) {
        result.textContent = "Cannot divide by zero";
        return;
        }

        resultValue = number1 / number2;
        break;
   }

   if (!Number.isInteger(resultValue)) {

   resultValue = Number(resultValue.toFixed(2));
   }

   result.textContent = `Result: ${resultValue}`;

   addToHistory(
      `${number1} ${operation} ${number2} = ${resultValue}`
   );

  }

clearBtn.addEventListener("click", () => {
   num1.value = "";
   num2.value = "";
   result.textContent = "";
   history.innerHTML = "";
   localStorage.removeItem("calculatorHistory");
   lastOperation = "+";
   num1.focus();
});

function handleEnter(event) {
   if (event.key !== "Enter") {
      return;
   }
      calculate(lastOperation);
   }


function setOperation(operation) {
   lastOperation = operation;
   calculate(operation);
}

num1.addEventListener("keydown", handleEnter);
num2.addEventListener("keydown", handleEnter);

addBtn.addEventListener("click", () => setOperation("+"));
subBtn.addEventListener("click", () => setOperation("-"));
mulBtn.addEventListener("click", () => setOperation("*"));
divBtn.addEventListener("click", () => setOperation("/"));

document.addEventListener("keydown", (event) => {
   if (
      document.activeElement !== num1 &&
      document.activeElement !== num2
   ) {
      return;
   }

   switch (event.key) {
      case "+": 
       setOperation("+");
       break;
      case "-": 
       setOperation("-");
       break;
      case "*": 
       setOperation("*");
       break;
      case "/": 
       setOperation("/");
       break; 
   }
});

loadHistory();
  