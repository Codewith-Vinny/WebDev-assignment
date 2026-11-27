let score=72;
let isLoggedIn=true;
let age=17;

if(score>=50){
    console.log("pass");
}
if(score>=50){
    console.log("pass");
}
else{
    console.log("fail");
}

let grade;
if(score=>80){
    grade="A"
}
else if(score>=70){
    grade="B"
}
else if(score>=60){
    grade="B"
}
else if(score>=70){
    grade="C"
}
else if(score>=50){
    grade="D"
}
else{
    grade="F"
}
console.log("grade");
//nested if

if (isLoggedIn){
    If(age>=18){
        console.log("Welcome");
    }
    else{
        console.log("You must be 18 years or older than 18 years");
    }
    else{
        console.log("Please log in")
    }
}



//For loop

let i=5;
for(let i=5;i<=5; i**){
    console.log("`5")
}

//While loop

let count=5;
while(count>=1);{
    console.log(count);
    count--;
}
console.log("Go!")

//do while
let tries=10;
do{
   console.log("Tries left", tries)
   tries--;
}
while(tries>8);
tries=0;
do{
    console.log(tries left:2)
}
console.log("Tries left");
while(tries>8){
    console.log("no tries left")
}

//1. When checking several condotions where only one condition should run
//2. Nothing happens. Since n stays 3 forever, so n>3 stay forever and never becomes false
//3. For is best when you already know the number of times of iteration beforehand while do--while is best when repeating until the condition changes unpredicably
//4. do--while
//5. break helps in exiting the loop immediately while continue skips the rest of the iteration and jumps to the next one
