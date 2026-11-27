const FirstName="Vincent"
let fName="Vincent"
let lName="Otieno"
let age=25;
const Workdays=7;
let isLoggedIn=true;
const colour="Black"
const Pi=3.1422;
const bigNumber=1200003099329029N;
const id=Symbol("id");

//The suprising is the typeof Null which will return an object
//Null represent value absence while undefined is a variable with assigned value
// we use undefined when a value has not been assigned yet and Null when we deliberately want to represent an empty value
console.log(someVariable)//The value of someVariables are undefinedx because it was declared without being assigned a value

console.log(fName + "" + lName);
console.log( `${fName} ${lName}`);
console.log(fName.concact("",lName));


const message = "our session starts at 9pm."
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message);// the original string did not change

let greeting = "Hello world";
greeting.slice(0,4);
greeting.slice(6,9);
greeting.slice(-5);
greeting.substring(-5);//Slice(-5) returns world while substring(-5) returns hello because substring treat negative numbers as 0


D4
"banana".replace("a", "o"); // bonana
"banana".replaceAll("a", "o"); //bonono
D5
const userInput = " hello@example.com "
console.log(userInput.trimEnd());//Before trim: 19
console.log(userInput.trimStart());//After trim: 17

.trimStart() //removes spaces from the beginning.
.trimEnd() //removes spaces from the end.

D6
["A", "E", "I", "O", "U"]

["HTML", "CSS", "JavaScript"]

D7
At the end: "My Project Proposal-----------"
At the start: "-----------My Project Proposal"
D8
Bread...............60.00
Milk................55.00
Sugar...............120.00

Part E-Opreators
E1
 
let a = 7; 
let b = 3;

E2
let count = 5
console.log(count++)
console.log(count)
console.log(++count)
console.log(count--)
console.log(--count)
// count++ returns the old value while ++count increases by one first then returns the new value

