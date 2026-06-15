// Store submitted user names
let submittedUsers = [];

// Form Validation

const form = document.getElementById("myForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const messageBox = document.getElementById("messageBox").value.trim();

    if(name === "" || email === "" || messageBox === ""){

        message.textContent =
        "Name, Email and Message are required!";

        message.style.color = "red";

        return;
    }

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        message.textContent =
        "Enter a valid email address!";

        message.style.color = "red";

        return;
    }

    // Save submitted user name
    submittedUsers.push(name);

    message.textContent =
    "Form submitted successfully!";

    message.style.color = "green";

    // Optional: clear form after submit
    form.reset();

});


// Dark Mode + localStorage

const themeBtn =
document.getElementById("themeBtn");

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

}

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

    }
    else{

        localStorage.setItem("theme","light");

    }

});


// Load Submitted Users

const loadUsersBtn =
document.getElementById("loadUsers");

const userList =
document.getElementById("userList");

loadUsersBtn.addEventListener("click", function(){

    userList.innerHTML = "<li>Loading...</li>";

    setTimeout(() => {

        userList.innerHTML = "";

        if(submittedUsers.length === 0){

            userList.innerHTML =
            "<li>No users have submitted yet!</li>";

            return;
        }

        submittedUsers.forEach(user => {

            const li =
            document.createElement("li");

            li.textContent = user;

            userList.appendChild(li);

        });

    }, 1000);

});