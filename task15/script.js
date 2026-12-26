// 1. Function to find maximum number

function findMaximum(numbers) {

    return Math.max(...numbers);

}


// 2. Arrow function to calculate sum

const calculateSum = (numbers) => {

    return numbers.reduce(
        (total, number) => total + number, 0
    );

};


// 3. Anonymous function to count odd numbers

const countOddNumbers = function(numbers) {

    return numbers.filter(
        number => number % 2 !== 0
    ).length;

};


// Dummy array for testing

const dummyArray = [4, 8, 2, 11, 6, 7, 10];


// Display results

function displayResults(numbers) {

    const maximum = findMaximum(numbers);

    const sum = calculateSum(numbers);

    const oddCount = countOddNumbers(numbers);


    document.getElementById("maxResult").textContent = maximum;

    document.getElementById("sumResult").textContent = sum;

    document.getElementById("oddResult").textContent = oddCount;


    // Display array elements

    const arrayDisplay = document.getElementById("arrayDisplay");

    arrayDisplay.innerHTML = "";

    numbers.forEach((number, index) => {

        const item = document.createElement("span");

        item.className = "array-item";

        item.textContent = number;

        item.title = "Index: " + index;

        arrayDisplay.appendChild(item);

    });


    // Console output

    console.log("Array:", numbers);

    console.log("Maximum Number:", maximum);

    console.log("Sum of Elements:", sum);

    console.log("Odd Numbers Count:", oddCount);

}


// Calculate button functionality

function handleCalculate() {

    const input = document.getElementById("arrayInput").value.trim();

    const message = document.getElementById("message");

    if (input === "") {

        message.textContent = "Please enter numbers.";

        message.className = "error";

        return;

    }

    const parts = input.split(",");

    const numbers = parts.map(part => Number(part.trim()));

    if (
        parts.some(part => part.trim() === "") ||
        numbers.some(number => !Number.isFinite(number))
    ) {

        message.textContent = "Please enter valid numbers separated by commas.";

        message.className = "error";

        return;

    }

    displayResults(numbers);

    message.textContent = "Calculation completed successfully!";

    message.className = "";

}


// Button click event

document.getElementById("calculateBtn")
.addEventListener("click", handleCalculate);


// Run dummy array on page load

displayResults(dummyArray);