// 1. Change button color

function changeColor() {

    document.getElementById("colorButton").style.backgroundColor = "green";

}


// 2. Show greeting based on current time

function showGreeting() {

    let currentHour = new Date().getHours();

    if (currentHour < 12) {

        alert("Good Morning!");

    } else if (currentHour < 18) {

        alert("Good Afternoon!");

    } else {

        alert("Good Evening!");

    }

}


// 3. Add two numbers

function addNumbers() {

    let number1 = Number(document.getElementById("number1").value);

    let number2 = Number(document.getElementById("number2").value);

    let sum = number1 + number2;

    document.getElementById("result").innerText = "Result: " + sum;

}