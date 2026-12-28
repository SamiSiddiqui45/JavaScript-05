q1
let char=prompt("enter a signal character");
let code=char.charCodeAt(0);

if(code>=48 && code<=57){
    alert("Number");
}else if(code>=65 && code<=90){
    alert("Uppercase");
}else if(code>=97 && code<=122){
    alert("Lowercase");
}


q2
let firstInteger=Number(prompt("enter a first number"));
let secondInteger=Number(prompt("enter a second number"));
let largerNumber;

if(firstInteger===secondInteger){
    console.log("yes two numbers  are equal");
}else{
    console.log("two numbers are not equal");
}
if(firstInteger>secondInteger){
    largerNumber=firstInteger;
}else if(secondInteger>firstInteger){
    largerNumber=secondInteger;
}if(largerNumber!==undefined){
console.log(largerNumber);
}

q3
let inputNumber=Number(prompt("enter a number"));
let variable;

if(inputNumber>0){
    variable="positive";
}else if(inputNumber<0){
    variable="negative";
}else if(inputNumber===0){
     variable="zero";
}
console.log(variable);

q4
let character=prompt("enter a character").toLowerCase();

if(character==="a" || character==="e" || character==="i" || character==="o" || character==="u"){
    alert("the given alphabet is vowel");
}else{
    alert("the given alphabet is not vowel");
}

q5
let correctPassword="abcdE123";

 let incorrectPassword=prompt("enter a second password");

if(incorrectPassword==="" || incorrectPassword===null){
    alert("please enter your password");
}else if(correctPassword===incorrectPassword){
    alert("The password you entered matches the orignal password");
}else{
    alert("Incorrect password");
}

q6
var greeting;
var hour=13;
if(hour<18){
    greeting="Good day";
}else{
    greeting="Good evening";
}

q7
let time=Number(prompt("enter a number"));

if(time>=0 && time < 1200){
    alert("Good morning!");
}else if(time >= 1200 && time < 1700){
    alert("Good afternoon!");
}else if(time >= 1700 && time < 2100){
    alert("Good evening");
}else if(time >= 2100 && time <= 2359){
    alert("Good night!");
}
