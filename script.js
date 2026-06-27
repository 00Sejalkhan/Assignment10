// Q 1
var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");
var fullName = firstName + "" +
lastName;
document.write(fullName + "<br>");

// Q 2

var mobile = prompt("Enter your favorite mobile phone model");
var nameLength = mobile.length;
 document.write( "favorite mobile phone model is : "+ mobile + " and its length is : " + nameLength + "<br>");
var country = "Pakistani";


// // Q3
var index = country.indexOf("n");
document.write("String : " +  country +" <br>" + "Index of n is : " + index + "<br>" )
var greet = "Hello World";
var last = greet.lastIndexOf("l");
document.write("String : " +  greet +" <br>" + " last Index of l is : " + last+ "<br>"  );


// Q4
var Country = "Pakistan"
document.write("String : " +  Country +" <br>" + "character at 3rd index: "+ Country.charAt(3) + "<br>");


// Q5
var name1 = "Hello";
var name2 = "World";
var result = name1.concat(name2);
document.write(result);

// Q7
var text = "“Karachi”";
var newText = text.replace("Karachi" , "Islamabad");
document.write("City : " + text + "<br>" + "After replacement :  " + newText + "<br>");


// Q8
var message = "Ali and Sami are best friends. They play cricket and football together";
var andReplace = message.replace(/and/g, "&");
document.write(andReplace + "<br>");

// Q9
 
 var number = 472;
 var newNumber = number.toString();
 document.write( "Value : " + number  + "<br>" + "Type : "  + typeof(newNumber) + "<br>");
  var number1 = 472;
 document.write( "Value : " + number1  + "<br>" + "Type : "  + typeof(number1) + "<br>");


//  Q10

var upper = prompt("Enter any word");
 upper2 =upper.toUpperCase();
document.write("User input : " + upper + "<br>" + "Upper case : " + upper2+ "<br>");



// // Q11

var js = prompt("Enter any name");
var java = js.charAt(0).toUpperCase() + js.slice(1).toLowerCase();
document.write("User input : " + js + "<br>" + "capitalized case : " + java+ "<br>")


// Q 12

var num2 = 35.36;
var newNum2 = num2.toString().replace("." , "");
document.write ("Number : " + num2 + "<br> " + "Result : "+ newNum2);


// Q 13
var enterName = prompt("Enter valid name");
var found = true;
for(var i = 0; i<enterName.length; i++){
    var j = enterName.charCodeAt(i);

    if(j === 33 || j === 44 || j === 46 || j === 64 ){
        alert("Please  enter a valid username")
var found = false;

        break;
    } 
}
if(found === true){
    alert("Username is valid: " + enterName);
};

// Q 14
 
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to our bakery! What do you want to order?");
var found = false;
var itemIndex = -1

for(var i =0; i<A.length; i++ ){
    if(A[i].toLowerCase() === userInput.toLowerCase()){
         found = true;
         itemIndex = i;
        break;
    }
}
if(found == true){
    alert(userInput + " is available at index " + itemIndex + " in our Bakery");
} else {
    alert("We are sorry, " + userInput + " is not available in our Bakery");
}

// Q 17

var foundLetter = false;
var foundNum = false;

if (pass.length < 6) {
    document.write("<br>"+  "Enter password : "+pass+ "<br>"+" Password must be at least 6 characters long" + "<br>");
}
else if ( pass.charCodeAt(0) >= 48 && pass.charCodeAt(0) <=57) {
    document.write("<br>"+  "Enter password : " + pass +"<br>"+" Password cannot start with a number" + "<br>");
}
else {

    for (var i= 0; i<pass.length; i++) {

        var code = pass.charCodeAt(i);

        if ((code >= 65&& code <= 90) || (code >=97 && code <= 122)) {
            foundLetter = true;
        }

        if (code >= 48 && code <= 57) {
            foundNum = true;
        }
    }

    if (foundLetter === false || foundNum === false) {
        document.write("<br>"+   "Enter password : "+pass +"<br>"+" Password must contain both alphabets and numbers" + "<br>");
    }
    else {
        document.write("<br>"+  "Enter password : "+ pass+"<br>"+" Valid Password" + "<br>");
     }
 }

// Q 15

var university = "University of Karachi";
var arr=university.split("")

for(var i=0; i<university.length; i++){
    document.write(arr[i] + "<br>")
}



// // Q 16
var pak = prompt("Enter any word")
document.write("User Input : " + pak + "<br>" + "Last character of output : " + pak.slice(-1) + "<br>")

var str = "The quick brown fox jumps over the lazy dog";
str = str.toLowerCase();
var total = 0;
for (var i = 0; i < str.length; i++){
    if(str.slice(i , i+ 3)=== "the"){
        total = total + 1
    }
}
document.write(
    "Text: The quick brown fox jumps over the lazy dog" +
    "<br>" +
    "There are " + total + " occurrences of word 'the'"
);





