const loggedInUser =
localStorage.getItem("loggedInFarmer");

if(!loggedInUser){

    window.location.href =
    "login.html";
}

const farmerData =
JSON.parse(
localStorage.getItem(
"farmer_" + loggedInUser
));

document.getElementById("username").textContent =
farmerData.username;

document.getElementById("phone").textContent =
farmerData.phone;

function goAddCrop(){

    window.location.href =
    "addcrop.html";
}

function goStockList(){

    window.location.href =
    "mystock.html";
}

function logout(){

    localStorage.removeItem(
    "loggedInFarmer"
    );

    window.location.href =
    "login.html";
}