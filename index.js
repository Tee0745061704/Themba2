let display = document.getElementById('display');
calculation = '';
function displayValue(value){
    calculation += value;
    display.value = calculation;
}
function clearDisplay(){
    calculation = "";
    display.value = calculation;
}
function backspace(){
    calculation = calculation.slice(0, -1);
    display.value = calculation;
}

