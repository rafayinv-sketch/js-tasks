// 1 Print all elements of an array.
// function printArray() {
//     let input = document.getElementById("userInput").value;
//     let arr = input.split(",");
//     let outputDiv = document.getElementById("output");
//     outputDiv.innerHTML = ""; 

//     for (let i = 0; i < arr.length; i++) 
//     {
//         outputDiv.innerHTML += arr[i].trim() + "<br>";
//     }
// }


// 2 Find the largest number in an array.
// function findLargestValue() 
// {
//     let input = document.getElementById("userInput").value;
//     let arr = input.split(",").map(Number);
//     console.log("arr" , arr);
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = "";

//     let max_val = arr[0];
//     for (let i = 0; i < arr.length; i++) 
//     {
//         if (arr[i] >= max_val) 
//         {
//             max_val = arr[i];
//         }
//     }
//     outputdiv.innerHTML = "Largest value: " + max_val;
// }


// 3 Count how many times "a" appears in "javascript".
// function countLetter() 
// {
//     let inputWord = document.getElementById("userInputword").value;
//     let inputLetter = document.getElementById("userInputletter").value;
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = "";

//     let count = 0;
//     for (let i = 0; i < inputWord.length; i++) 
//     {
//         if (inputWord[i] === inputLetter) 
//         {
//           count++;
//         }
//     }
//     outputdiv.innerHTML = "The letter " + inputLetter + " appears in " + inputWord + " is " + count;
// }


// 4 Create an array of numbers from 1 to 5 and print their squares.
// function printSquare()
// {
//     let inputarray = document.getElementById("inputArray").value;
//     let arr = inputarray.split(",");
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = ""; 
    
//     let newArr = [];
//     let sqr=0;
//     for (let i = 0; i < arr.length; i ++)
//     {
//         sqr = arr[i]*arr[i];
//         newArr.push(sqr);
//     }
//     outputdiv.innerHTML = "Square of the given array is = " + newArr;
// }


// 5 Merge two arrays into one
// function ArrayMerge()
// {
//     let inputarray1 = document.getElementById("inputArray1").value;
//     let inputarray2 = document.getElementById("inputArray2").value;
//     let arr1 = inputarray1.split(",");
//     let arr2 = inputarray2.split(",");
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = ""; 

//     outputdiv.innerHTML = "Array's after merge is = " + arr1.concat(arr2);
// }


// 6 Create an object for a student with name, age, and grade. Print each property.
// let outputP = document.getElementById("output");
// const student =
// {
//     name: "Abdul Rafay",
//     age: 22,
//     grade: "A"
// };
// outputP.innerHTML = "The student name is " + student.name + ". He is " + student.age + " years old. " + "He got " + student.grade + " in class.";


// 7 Add a new property "school" to the student object.
// let outputP = document.getElementById("output");
// const student =
// {
//     name: "Abdul Rafay",
//     age: 22,
//     grade: "A"
// };
// student.school = "APS";
// outputP.innerHTML = "The new property added in student class is school name that is " + student.school;


// 8 Count the number of properties in an object.
// let outputP = document.getElementById("output");
// const student =
// {
//     name: "Abdul Rafay",
//     age: 22,
//     grade: "A",
//     school: "APS"
// };
// let countProperty = Object.keys(student).length;
// outputP.innerHTML = "There are " + countProperty + " properties in this object.";


// 9 Write a function to calculate the factorial of a number.
// function Findfactorial()
// {
//     let inputNum = document.getElementById("input").value;
//     let num = Number(inputNum);
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = ""; 
//     let fact = 1;
//     for(let i=1; i<=num; i++)
//     {
//         fact*=i;
//     }
//     outputdiv.innerHTML = "The fctorial of " + num + " is " + fact;
// }


// 10 Write a function that checks if a word is a palindrome (e.g., "madam").
// function checkPalindrome() 
// {
//     let inputWord = document.getElementById("Inputword").value.toLowerCase();
//     let outputdiv = document.getElementById("output");
//     let isPalindrome = true;
//     for (let i = 0; i < inputWord.length / 2; i++) 
//     {
//         if (inputWord[i] !== inputWord[inputWord.length - 1 - i]) 
//         {
//           isPalindrome = false; 
//           break; 
//         }
//     }
//     if (isPalindrome) 
//     {
//         outputdiv.innerHTML = "The word is a palindrome.";
//     } 
//     else 
//     {
//         outputdiv.innerHTML = "The word is not a palindrome.";
//     }
// }


// 11 Create a function that converts Celsius to Fahrenheit.
// function convertCelsius() 
// {
//     let inputcelsius = document.getElementById("Inputcelsius").value;
//     let outputdiv = document.getElementById("output");
//     let c = Number(inputcelsius);
//     outputdiv.innerHTML = "";

//     let f;
//     f = (c*(9/5))+32;

//     outputdiv.innerHTML = "Convert " + inputcelsius + " degree Celsius into Fahrenhite: " + f;
// }


// 12 Take a user’s age and check if they are eligible to vote (18+).
// function checkAge() 
// {
//     let input = document.getElementById("inputage").value;
//     let age = Number(input);
//     let outputdiv = document.getElementById("output");
//     let valid_age = 18;
//     if (age >= 18)
//     {
//         outputdiv.innerHTML = "The user is eligible to cast vote."
//     }
//     else
//     {
//         outputdiv.innerHTML = "The user is not eligible to cast vote."
//     }
// }


// 13 Write a program to simulate a dice roll (random number 1–6).
// function diceRoll() 
// {
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = Math.floor(Math.random() * 6) + 1;
// }


// 14 Ask the user for a number and print its multiplication table.
// function printTable() 
// {
//     let inputNumber = document.getElementById("inputnum").value;
//     let num = Number(inputNumber);
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = "";
//     for (let i = 1; i <= 10; i++) 
//     {
//         let table = num * i;
//         outputdiv.innerHTML += num + " * " + i + " = " + table + "<br>";
//     }
// }


// 15 ATM Cash Withdrawal.
// function Castwithdrawal() 
// {
//     let inputNumber = document.getElementById("inpuMoney").value;
//     let money = Number(inputNumber);
//     let outputdiv = document.getElementById("output");
//     outputdiv.innerHTML = "";

//     let denomination = [5000, 1000, 500]; 

//     if (money % 500 !== 0) 
//     {
//         outputdiv.innerHTML = "Invalid Amount!!";
//         return;
//     }

//     for (let i = 0; i < denomination.length; i++) {
//         let note = denomination[i];
//         let count = Math.floor(money / note); 
//         if (count > 0) 
//         {
//             outputdiv.innerHTML += count + " x " + note + "<br>";
//             money = money % note; 
//         }
//     }
// }