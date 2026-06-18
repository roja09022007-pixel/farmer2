document
.getElementById("registerForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const username =
    document.getElementById("username").value;

    const phone =
    document.getElementById("phone").value;

    const password =
    document.getElementById("password").value;

    const farmer = {

        username: username,
        phone: phone,
        password: password

    };

    localStorage.setItem(
        "farmer_" + username,
        JSON.stringify(farmer)
    );

    const popup =
    document.getElementById("popup");

    popup.classList.add("show");

    setTimeout(() => {

        popup.classList.remove("show");

        window.location.href =
        "login.html";

    }, 2000);

});