1 Diference between compiled and interpreted languages
#compiled language translate the whole program into machine code before interpreting it while interparated language interprate machine code line by line into machine code


2 Diference between statycally and dynamically typed language
#Statically variables are checked before the program runs ie
let score=70; //typscript knows scores is a number
score='seventy'; //This bringsan error.Type string is not assignable to type number
#Dynamically type is where variables are checked whilethe program runs and and the same variable can hold a different datatype at diferent moment ie
let food="omena" //currently a srting
consol.log(typeof food) //'string'
food=2; // now it holds a number
console.log(typeof food) // 'number'


3 RUNNING GCC MAIN.C-O MAIN + ./main VS node app.js
#When you run gcc main.c -o main followed by ./main, GCC compiles the C source code into executable program file named main and ./main runs the compiled machine code
#When  you run node.js starts up the javascript engine(V8) to parse, compile and execute app.js directly


4 JIT (JUST-IN-TIME) compilation VS V8
#JIT means the engine compiles part of the javascriptinto native machine code while the program is running, instead of only interprating everything slowly line by line


5 Is every compiled language statistically typed?
#no, compilation and static typing are different concepts

6
 C | compile | static
Java| compile|static
python|inerprated|dynami
Javascript|interprated|dynamic
typscript|compiled|static
Go|interprated|dynamic
PHP|INTERPRATED|DYNAMIC




PART B_Read Code
B1. Typescrit
let userName="Vincent"
userName=1
console.log(userName)
1. The line that caused the eror is the line with userName=1





2. by typing the name inside the quotation marks. Then typescript usestype inference to automatically infer that userName has typee string
3. The generated javascript does not contain typescript type a notation because javascript does not use those a notations.
4. Javascript allows the variables to change from string to a number as it is dynamcally typed


B2 C
1. (a) Using double quotation marks to assign a character variable instead of a single quotation marks
(b) Printf  expects a format string as it's fisrt argument but userName is a character
2. A character in Cstores a single character as a small intergervalue therefore C allows you to assign an interger such as 1 to a character variable 
3. #include<stdio.h>
void main(){
char userName[30] ="Vincent";
userName = 1;
printf("%s",usetName)
}
4. The errors were found before the program ran during compilation 


Part C_ Variables and Data types 
2.
