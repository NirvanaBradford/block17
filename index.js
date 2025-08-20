//=== State ==
const numberBank = [];
const odds = [];
const evens = [];

//=== State Logic ===
//addNumber function logic
function addNumbers(numbers) {
  numberBank.push(numbers);
  // update the ui to show the code
  render();
}

//sortOne function logic
function sortOne() {
  // return empty array
  if (numberBank.length === 0) {
    return;
  }

  //sort numbers
  sortNumbers(numberBank.shift());

  //refresh the ui with the updated value
  render();
}

//sortAll function logic
function sortAll() {
  //keeps looping through until nothing is left
  while (numberBank.length > 0) {
    sortNumbers(numberBank.shift());
  }

  render();
}

//sortNumbers function logic
function sortNumbers(number) {
  const parsedNumber = parseInt(number);
  if (parsedNumber === "") {
    alert("Invalid Input. Please enter a number", number);
    return;
  }

  if (parsedNumber % 2 === 0) {
    evens.push(parsedNumber);
  } else {
    odds.push(parsedNumber);
  }
}

//=== Components - What is being displayed in the UI
//create a form
function numberFunction() {
  // create a form tag/element
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label for= "number">add number</label>
    <input name= "number" id="number" type= "text" placeholder= "add a number to the bank">
    <button type="submit" data-action="addNumber">Add Number</button>
    <button type="submit" data-action="sortOne">Sort One</button>
    <button type="submit" data-action="sortAll">Sort All</button>
    `;

  // adding eventListener to $form
  $form.addEventListener("submit", function (event) {
    // prevent the page refreshing
    event.preventDefault();
    const action = event.submitter.dataset.action;
    const formData = new FormData($form);

    const userInput = formData.get("number");

    if (action === "addNumber" && userInput !== "") {
      addNumbers(userInput);
    } else if (action === "sortOne") {
      sortOne();
    } else if (action === "sortAll") {
      sortAll();
    }
  });

  return $form;
}

function numberGroup(label, num) {
  const $section = document.createElement("section");
  $section.style.width = "90%";

  $section.innerHTML = `<h2>${label}</h2>
    <ul></ul>`;

  const $ul = $section.querySelector("ul");
  $ul.style.listStyle = "none";
  $ul.style.display = "inline-flex";
  $ul.style.border = "solid, 2px, black";
  $ul.style.padding = "15px";
  $ul.style.width = "100%";
  $ul.style.height = "5px";
  $ul.style.alignItems = "center";
  $ul.style.borderRadius = "8px";
  $ul.style.marginTop = "1px";

  num.forEach((num) => {
    const $li = document.createElement("li");
    $li.style.marginLeft = "5px";

    $li.textContent = num;
    $ul.appendChild($li);
  });

  return $section;
}

// create a render function
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Evens</h1>
    <numForm></numForm>
    <numberGroup id= "numberList"></numberGroup>
    <numberGroup id= "evens"></numberGroup>
    <numberGroup id= "odds"></numberGroup>
    `;

  $app.querySelector("numForm").replaceWith(numberFunction());
  $app
    .querySelector("numberGroup#numberList")
    .replaceWith(numberGroup("Bank", numberBank));

  $app
    .querySelector("numberGroup#evens")
    .replaceWith(numberGroup("Evens", evens));

  $app.querySelector("numberGroup#odds").replaceWith(numberGroup("Odds", odds));
}

//invoke function
render();
