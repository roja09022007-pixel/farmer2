const loggedInUser =
localStorage.getItem("loggedInFarmer");

if(!loggedInUser){

    window.location.href =
    "login.html";
}

const cropContainer =
document.getElementById("cropContainer");

function loadMyCrops(){

    const allCrops =
    JSON.parse(
    localStorage.getItem("allCrops")
    ) || [];

    const myCrops =
    allCrops.filter(
    crop => crop.owner === loggedInUser
    );

    cropContainer.innerHTML = "";

    if(myCrops.length === 0){

        cropContainer.innerHTML = `
        <div class="no-data">
            No Crops Added Yet 🌾
        </div>
        `;

        return;
    }

    myCrops.forEach(crop => {

        cropContainer.innerHTML += `

        <div class="crop-card">

            <h2>🌾 ${crop.cropName}</h2>

            <p><strong>Farmer:</strong>
            ${crop.farmerName}</p>

            <p><strong>Place:</strong>
            ${crop.place}</p>

            <p><strong>Phone:</strong>
            ${crop.phone}</p>

            <p><strong>Details:</strong>
            ${crop.cropDetails}</p>

            <p><strong>Stock:</strong>
            ${crop.stock} KG</p>

            <p><strong>Price:</strong>
            ₹${crop.price} / KG</p>

            <button
            class="remove-btn"
            onclick="removeCrop(${crop.id})">

            Remove Crop

            </button>

        </div>

        `;
    });
}

function removeCrop(id){

    let allCrops =
    JSON.parse(
    localStorage.getItem("allCrops")
    ) || [];

    allCrops =
    allCrops.filter(
    crop => crop.id !== id
    );

    localStorage.setItem(
    "allCrops",
    JSON.stringify(allCrops)
    );

    loadMyCrops();
}

function goDashboard(){

    window.location.href =
    "dashboard.html";
}

loadMyCrops();