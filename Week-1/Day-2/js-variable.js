// Developer: Michael Lecon

// Day-2 Variables
 // In JavaScript, variables are used to store values. You can declare variables using var, let, or const.

 // "let"
         // "let" is used to declare a variable whose value can be change later.
       
         // If I declare it in a block, I can use its name only in that block.
         // This example shows what it means to reassign a value.
       
         let myVariable = 10; // I create a variable named myVariable and give  it the value 10.
         myVariable = 20;     // I give that same variable a new value: 20.

        // Explain why? // I can change myVariable from 10 to 20 because i declared myVariable as 10 with "let". The name of the variable stays the same but the value changes.

 
   //"const"means constant

         // I use a const variable to declare a block-scope variable i cant reassign.
         // I preffer const when i do not want the variable to be reassigned.
         // With const i can change the content of an object or array, but the variable still refers to the same one.

         // Example

         const myArray = [1, 2, 3,];  // I give the name myArray to a list containing 1,2 and 3. The brackets mark the list. const means myArray will keep reffering to this same list.
         console.log(myArray); // This prints my array so i can see its values 1,2,3.

         myArray.push(4); // This means Add 4 to the end of myArray so that now it holds 1,2,3,4.
         myArray = [5, 6, 7] ; // Error i cant assin myArray to a new list because i used const.

         // using const in a basic variable

         const HRPlatoon = 23; // I give HRPlatoon the value 23. And because i used const, i can not reassign its value
         
         // Example
         const HRPlatoon = 12; // This will result in an error because I used const, so I can’t change HRPlatoon’s value from 23 to 12.


         // A const declares a variable the same way as let, but i cant reassign its value.

   //var means variable 
   
         // I use "var" to create a named variable. i can give it a value and change that value later.
         // A variable i decalre with "var" in an "if" block can still be used after the closing brace. This could surprise me if I expected the variable to stay in that block. With "let" or "const", the variable stays in the block where i declared it.

         // Example
         var myVar = 30; // This creates "myVar" and sets its value to 30. Since  "var" to declare "myVar" I will be able to change the value later.
         myVar = 23; // This is allowed because i declared myVar with "var" in the line above so i can change my value from 30 to 23 just by typing "myVar = 23".
        
         // Variable declaration examples:

          var name = "John"; // name is the variable. "John" is its value.
          var name2 = ["John", "Chris", "Mike", "Sam", "Brandon", "Buddy"]; // Six names, at indexes 0 through 5.
          let age = 35; // I can give age a new value later. I could later write age = 36
          const country = "USA"; // When my code reads country late, it gets the text "USA", The keyward "const" does not let me give "country" a different value later on.

         // This is a local scope
          function ageAccess () {
         Access = myVar - currentYear ;
         console.log(Access);
         }
         // If i call this function the calculation fails because i have not defined currentYear with a value. To make access local to this function, i also need to declare it here with the "let" or "const" variable.

         // This is a local scope as well
         function nameVerify () {
         Verification = name2(user.input) // I use the user's number as the index to pick a name from the list I stored in name2 above.
         console.log(nameVerify); // When this line runs, it shows the function itself in the console.
         }