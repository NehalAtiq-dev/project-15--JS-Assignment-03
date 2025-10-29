// Task 1: Age Alert - show "I am XX years old"
function task1() {
    var age = prompt("Please enter your age:");
    if (age === null) {
        alert("You cancelled the prompt.");
        console.log("You cancelled the prompt.");
        return;
    }
    var ageNum = Number(age);
    if (isNaN(ageNum) || ageNum <= 0) {
        alert("Please enter a valid positive number for age.");
        console.log("Please enter a valid positive number for age.");
        return;
    }

    // This is the change: show actual age
    var message = "I am " + ageNum + " years old";
    alert(message);
    console.log(message);
}

// Task 2: Visit Count - alert & log
function task2() {
    var visits = localStorage.getItem('visitCount');
    if (!visits) visits = 0;
    visits = Number(visits) + 1;
    localStorage.setItem('visitCount', visits);

    var message = "You have visited this page " + visits + " time" + (visits > 1 ? "s." : ".");
    alert(message);
    console.log(message);
}

// Task 3: Birth Year - alert & log
function task3() {
    var age = prompt("Enter your age to calculate your birth year:");
    if (age === null) {
        alert("You cancelled the prompt.");
        console.log("You cancelled the prompt.");
        return;
    }
    var ageNum = Number(age);
    if (isNaN(ageNum) || ageNum <= 0) {
        alert("Please enter a valid positive number for age.");
        console.log("Please enter a valid positive number for age.");
        return;
    }
    var currentYear = new Date().getFullYear();
    var birthYear = currentYear - ageNum;
    var message = "Your birth year is approximately: " + birthYear;
    alert(message);
    console.log(message);
}

// Task 4: Online Shopping - alert & log
function task4() {
    var message = "Welcome to the online shopping portal! Start adding items to your cart.";
    alert(message);
    console.log(message);
}

// Run all tasks together - alerts & logs everything
function runAllTasks() {
    var age = prompt("Run all tasks:\nPlease enter your age:");
    if (age === null) {
        alert("Run all tasks cancelled by user.");
        console.log("Run all tasks cancelled by user.");
        return;
    }
    var ageNum = Number(age);
    if (isNaN(ageNum) || ageNum <= 0) {
        alert("Please enter a valid positive number for age.");
        console.log("Please enter a valid positive number for age.");
        return;
    }

    // Task 1
    var ageMessage = "I am " + ageNum + " years old";
    alert(ageMessage);
    console.log("Age Alert: " + ageMessage);

    // Task 2
    var visits = localStorage.getItem('visitCount');
    if (!visits) visits = 0;
    visits = Number(visits) + 1;
    localStorage.setItem('visitCount', visits);
    var visitMessage = "You have visited this page " + visits + " time" + (visits > 1 ? "s." : ".");
    alert(visitMessage);
    console.log("Visit Count: " + visitMessage);

    // Task 3
    var currentYear = new Date().getFullYear();
    var birthYear = currentYear - ageNum;
    var birthMessage = "Your birth year is approximately: " + birthYear;
    alert(birthMessage);
    console.log("Birth Year: " + birthMessage);

    // Task 4
    var shoppingMessage = "Welcome to the online shopping portal! Start adding items to your cart.";
    alert(shoppingMessage);
    console.log("Online Shopping: " + shoppingMessage);
}
