function getNumbers() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    return [a, b];
}

function addNumbers() {
    var nums = getNumbers();
    showResult(nums[0] + nums[1]);
}

function subtractNumbers() {
    var nums = getNumbers();
    showResult(nums[0] - nums[1]);
}

function multiplyNumbers() {
    var nums = getNumbers();
    showResult(nums[0] * nums[1]);
}

function divideNumbers() {
    var nums = getNumbers();
    showResult(nums[0] / nums[1]);
}

function powerNumbers() {
    var nums = getNumbers();
    showResult(nums[0] ** nums[1]);
}

function clearAll() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerHTML = "";
}

function showResult(value) {
    document.getElementById("result").innerHTML = value;
}

function clearAll() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerHTML = "";
}

function showResult(value){
var output = document.getElementById("result");
    output.innerHTML = String(value);

    if (value < 0) {
        output.style.color = "red";
    } else {
        output.style.color = "black";
    }
}