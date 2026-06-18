document
.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    const farmerData =
    localStorage.getItem("farmer_" + username);

    if(!farmerData){

        alert("User Not Found!");

        return;
    }

    const farmer =
    JSON.parse(farmerData);

    if(farmer.password !== password){

        alert("Invalid Password!");

        return;
    }

    localStorage.setItem(
        "loggedInFarmer",
        username
    );

    const popup =
    document.getElementById("popup");

    popup.classList.add("show");

    setTimeout(() => {

        window.location.href =
        "dashboard.html";

    }, 2000);

});