/* Developer: Michael Lecon*/

// Scope. 
// Scope means where my code can use this variable
// 3 things to look for as i read the code below.
// #1 The title/label of the variable aka variable name
// #2 The name of the action aka function name
// #3 The Instructions aka function body
// Depending on where i create a variable and whether i use var,let or const will determine where my code can use it. The part of my code where i can use that variable is called its scope

// Types of scopes

  // 1. Global scope **
     // A Global Scope means the whole script can use the named variable. Follow one customer through the bookstore website. When someone opens the site, one part says “Welcome to Oak Street Books.” At checkout, another says “Thanks for shopping at Oak Street Books.” The receipt code puts “Oak Street Books” at the top. Each part writes its own message, but they all pull the words “Oak Street Books” from the same variable when that part of the code runs. Global scope means your whole script can use the store name.

     // Example:

     var storeName = "Oak Street Books";
     function showStoreName() { 
     console.log(storeName); 
     }

     // Explanation

     var storeName = "Oak Street Books"; //The title/label of this variable is "storeName"

     // (var) means "I am declaring a variable"
     // A Variable is a name you give a value while the code runs. The naming of a variable must follow these rules.
     //1. do use spaces in the naming
     //2. do not start with numbers in the naming
     //3. Must not contain special characters in the naming underscores and dollarsigns are the only exceptions

     // In this example I am telling the website to remember "Oak Street Books" under the name "storeName" so that the website can show the store name wherever its needed. 
     // With (var storeName = "Oak Street Books";), being written before the function starts this is defining "storeName" as a global variable since it is written directly in the stript.
 
     function showStoreName() {  //showStoreName is he name i give the action
     console.log(storeName); // The instruction: show the store name in the console (console.log means "show something in the console")
     }


     // "Function" is a set of instructions youre telling the browser to follow when  i call the function. In this example that instruction is "show the store name.
     // The empty () here is called a parameter list, and a parameter is a name for an input the function can receive when you call it. In this case it is empty because the function already has access to "storeName" via the [var storeName] line  you dont have to pass it in again.
     // Everything inside the {} is the instructions the browser will follow when I call the function.
     // "console.log" is the instruction we are using for the browser to follow when called but this is not the only instruction we can use here. console.log basically just tells the browser to display storeName in the console.

     console.log(storeName); //writing this line further down in the javascript script after you have already written the variable and function works because the browser will simply reference storeName from the global scope you had established earlier. storeName is global.

 // 2. Block Scope **
     //Block scope means when i create a variable using "let" or "const" between {}, my code can use it only inside that block. After the closing brace, my code can no longer use that variable. The message shows every time the browser reaches the instruction to show it. The block runs once and shows the name once. When the browser reaches "console.log(storeName). After the curly braces "storeName" is out of scope

     // Example
     {
     let storeName = "Oak Street Books";
     console.log(storeName); //In this situation it is accessible if the specific criteria is called on
     }

     // Between the {} i give the variable a name, a value and a seperate instruction that shows the message in the console. I use the keyword let to declare a variable whose value I can change later. Here, I name the variable "storeName" and give it the value "Oak Street Books". Because I declared "storeName" in this block, I can read or change it only in this block. After the closing brace, "storeName" is out of scope.
 
    console.log(storeName); // After the curly brace the (saleMessage) is out of scope so the browser cant find it here.

 // 3. Function/Local Scope
     // Function scope means a variable I declare with "var" in a function and can be used anywhere  inside that function. After the function's closing brace, that variable is out of scope
     // Example

     function showStorName() {
     var storeName = "Oak Street Books";
     console.log(storeName); // Instruction accessible here
     }

     // In Function/Local Scope "function" is written here first because you want to create the store name as a part of the instructions. making the store name local to this function.
     // showStoreName is just the name we gave for the function.
     // The {} contain the instructions the browser will follow when i call the function "showStoreName" Inside the {} i create "store name" and show "Oak Street Books" outside the {} this variable doesnt exist

    console.log(storeName); // This line is out of the {} so it will give an error because "storeName" was created in the function. and now after the {} this line is out of scope so the browser can not find it.