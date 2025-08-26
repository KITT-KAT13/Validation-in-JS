//Clear the calculator
function clearscreen(){
    document.getElementById("result").value ="";
}

//Appends the clicked value to the display.
function setScreenValue(value){
    document.getElementById("result").value += value;

}

//calculates and displays the results.
function calculateResult(){
    const resultElement = document.getElementById("result");
    const expression = resultElement.value.trim();


//check for empty input.
if (expression===""){
    resultElement.value ='Enter an expression';
    return;
}
//Evaluating and handling Errors.
try{
    resultElement.value = eval(expression);

}
catch(e){
    resultElement.value = 'Invalid expression';

   }
}  