/*alert("Hi, this is a demo pop up");
this is a FUNCTION Call*/

/*
1. Variables
2. Data Types
3. Loops
4. Conditional statements
5. Functions - their typescv
6. Error handling
7. Events - and listeners.
*/
//KEYWORD- Reserved words


/*Create a pop up which asks my user his/her name and then gives another pop up with that name in the greeting.*/

//scope
 
/*
let score = prompt("Hi, what is your score:");

//alert("Hi, "+username+" welcome to my website!");

//let score = 45.9;

let pass = false;

// String, numbers, boolean/flag/

//conditional statements

if (score>90) {
  alert("Excellent work!!");
}

else if(score>80) {
  alert("passed!");
}

else{
  alert("You have failed!");
}
  
for(let i=1; i<11 ; i=i+2){
  
  console.log(i);
}

/*1. Write the code and have it executed right away
2. Write the code and have control of when it executes!*/

/*function definition
function call */

//Web app -> 1. image gen, 2. vid gen, 3. essay.

//PARAMETER ??
//An piece of information that we give to the function

/*
function greet() {
  alert("Hi, welcome to my webapp!!");
}

//greet();

//let name = prompt("Please enter your name:")

function greet_person(name_of_the_user) { 
  alert("Hi, "+name_of_the_user+" welcome to my webapp!!");
  
}

//greet_person(name); //Argument
let num1 = parseInt(prompt("please enter number1:"));
let num2 = parseInt(prompt("please enter number2:"));
let num3 = parseInt(prompt("please enter number3:"));
let num4 = parseInt(prompt("please enter number4:"));
function add_numbers(a, b, c, d) {
   return a+b+c+d;
}

//let sum = add_numbers(num1, num2, num3, num4);
//console.log(sum);

//Listeners 
//DOM - Document Object Model
const control_of_send_btn = document.getElementById('submit');
const control_of_contact_me = document.getElementById('chicken');

function bavithra(){
  control_of_contact_me.innerHTML = "I was Contacted!";
}

control_of_send_btn.addEventListener("click", bavithra);
/*
control_of_send_btn.addEventListener("click", function(){
  //console.log("Send button was clicked!");
  control_of_contact_me.innerHTML = "I was Contacted!"
});
*/


//Task - Make the toggle theme button work
const control_of_toggle_btn = document.getElementById("toggle-theme");

control_of_toggle_btn.addEventListener('click', function(){
  document.body.classList.toggle("dark-theme");
});

//Task - Make admin login button work
let control_of_adminlogin_section = document.getElementById("admin-login");

function show_admin_login(){
  control_of_adminlogin_section.style.display = "block";
}




//Bring user responses up when right creds are entered in the admin login section.



//Task - Make the contact me section work.
const control_of_name = document.getElementById("name");
const control_of_email = document.getElementById("email");
const control_of_message = document.getElementById("message");
const control_of_send = document.getElementById("submit");

//Task - Make Admin login creds work
let control_of_adminform = document.getElementById("admin-form");


control_of_adminform.addEventListener('submit', function(e){
  e.preventDefault();
 const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

  //LOGIC GATES??
  let storedUsername = "farhan"
  let storedPassword = "1234567"
  //If you have 2 equal signs - types will NOT be taken into consideration.
  //If you have 3 equal signs - type will BE taken into consideration!
  if (username === storedUsername && password == storedPassword){
    alert("Login Successful!");
    //Hide the admin
    control_of_adminlogin_section.style.display = "none";
    
    
    //Show the user responses section
    document.getElementById("admin-section").style.display = "block";
    
    //Function call to Fetch The Messages from the Backend
    
      }
  else{
    alert("Access denied!");
  }
});

//Task - Make the contact me section store user responses. in localStorage(Chrome)

let control_of_contactme = document.getElementById("contact-form");

control_of_contactme.addEventListener('submit', function(e){
  e.preventDefault();
  
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let date = new Date().toLocaleString(); //date type to string
  
  let response = {
    name, email, message, date
  }
  
  //List of datapoints....Object type/Dictionary..(KEY VALUE PAIRS)
  let DummyDatabase = JSON.parse(localStorage.getItem('tempDB')) || [ ];
  //checking if tempDB exists then get the data, otherwise give me an empty list.
  
  DummyDatabase.push(response); //This is updating the data with the latest msg from the user.
  
  localStorage.setItem('tempDB', JSON.stringify(DummyDatabase)); //JS hands off data back to DB // If no DB by the name tempDB, it gets automatically created.
  
  alert("Thankyou for your message, will get back to you soon!");
  this.reset();
});

