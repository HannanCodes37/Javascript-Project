//TASK 1

let userName = prompt("Enter your name");
let userAge = prompt("Enter your age");
let userCity= prompt("Enter your city");
let userProfession = prompt("Enter your profession");
let userEmail = prompt("Enter your email");
let userNumber = prompt("Enter your phone number");

//TASK 2

let Data = JSON.parse(localStorage.getItem('data')) || [];

let userName = prompt("Enter your name");
let userAge = prompt("Enter your age");
let userCity= prompt("Enter your city");
let userProfession = prompt("Enter your profession");
let userEmail = prompt("Enter your email");
let userNumber = prompt("Enter your phone number");

if(userName.trim() && userAge.trim() && userCity.trim() && userProfession.trim() && userEmail.trim() && userNumber.trim() !== ''){


    let student = {
        name : userName,
        age : userAge,
        city : userCity,
        profession : userProfession,
        emil : userEmail,
        number : userNumber,

    };
    Data.push(student);
    console.log(Data);
    localStorage.setItem('data' , JSON.stringify(Data));
};

console.log(Data);


//TASK 3


let Data = JSON.parse(localStorage.getItem('data')) || [];

let userName = prompt("Enter your name");
let userAge = prompt("Enter your age");
let userCity= prompt("Enter your city");
let userProfession = prompt("Enter your profession");
let userEmail = prompt("Enter your email");
let userNumber = prompt("Enter your phone number");

if(userName.trim() && userAge.trim() && userCity.trim() && userProfession.trim() && userEmail.trim() && userNumber.trim() !== ''){


    let student = {
        name : userName,
        age : userAge,
        city : userCity,
        profession : userProfession,
        emil : userEmail,
        number : userNumber,

    };
    Data.push(student);
    console.log(Data);
    localStorage.setItem('data' , JSON.stringify(Data));
};

console.log(Data);

let div = document.getElementById('div')

div.innerHTML = '';

Data.forEach(function (Data) {
    div.innerHTML +=
      <div>
            <p> $ (Data.name)</p>
            <p> $ (Data.age)</p>
            <p> $ (Data.city)</p>
            <p> $(Data.profession)</p>
            <p> $(Data.email)</p>
            <p> $ (Data.number)</p>
        </div> 
    
});



console.log(document.childNodes[1]);
