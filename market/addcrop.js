const loggedInUser =
localStorage.getItem("loggedInFarmer");

if(!loggedInUser){

    window.location.href =
    "login.html";
}

document
.getElementById("cropForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const farmerName =
    document.getElementById("farmerName").value;

    const place =
    document.getElementById("place").value;

    const phone =
    document.getElementById("phone").value;

    const cropName =
    document.getElementById("cropName").value;

    const cropDetails =
    document.getElementById("cropDetails").value;

    const stock =
    document.getElementById("stock").value;

    const price =
    document.getElementById("price").value;

    const crop = {

        id: Date.now(),

        owner: loggedInUser,

        farmerName: farmerName,

        place: place,

        phone: phone,

        cropName: cropName,

        cropDetails: cropDetails,

        stock: stock,

        price: price
    };

    let crops =
    JSON.parse(
        localStorage.getItem("allCrops")
    ) || [];

    crops.push(crop);

    localStorage.setItem(
        "allCrops",
        JSON.stringify(crops)
    );

    const popup =
    document.getElementById("popup");

    popup.classList.add("show");

    document
    .getElementById("cropForm")
    .reset();

    setTimeout(() => {

        popup.classList.remove("show");

    }, 2000);

});