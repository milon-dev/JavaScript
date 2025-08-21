function myFunction(p1, p2) {
    return p1 * p2;
}

function calculateResult() {
    let result = myFunction(4, 3);
    document.getElementById("demo").innerHTML = result;
}

// You can add more functions here
function changeText() {
    document.getElementById("demo").innerHTML = "Hello from external JavaScript!";
}

function changeString() {
    let x = 'Having fun?';
    let result=x.substr(7, 10);
    document.getElementById("demo").innerHTML =result;
}