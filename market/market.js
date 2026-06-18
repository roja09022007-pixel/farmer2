let allCrops =
JSON.parse(
localStorage.getItem("allCrops")
) || [];

const cropContainer =
document.getElementById("cropContainer");

function displayCrops(crops){

    cropContainer.innerHTML = "";

    if(crops.length === 0){

        cropContainer.innerHTML = `
        <div class="no-data">
            No Crops Available 🌾
        </div>
        `;

        return;
    }

    crops.forEach(crop => {

        cropContainer.innerHTML += `

        <div class="crop-card">

            <h2>🌾 ${crop.cropName}</h2>

            <p>
            <strong>Farmer:</strong>
            ${crop.farmerName}
            </p>

            <p>
            <strong>Place:</strong>
            ${crop.place}
            </p>

            <p>
            <strong>Phone:</strong>
            ${crop.phone}
            </p>

            <p>
            <strong>Crop Details:</strong>
            ${crop.cropDetails}
            </p>

            <p>
            <strong>Available Stock:</strong>
            ${crop.stock} KG
            </p>

            <p>
            <strong>Price:</strong>
            ₹${crop.price} / KG
            </p>

            <a
            class="call-btn"
            href="tel:${crop.phone}">
            📞 Call Farmer
            </a>

        </div>

        `;
    });
}

function searchCrops(){

    const searchText =
    document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    const filteredCrops =
    allCrops.filter(crop =>

        crop.cropName
        .toLowerCase()
        .includes(searchText)

    );

    displayCrops(filteredCrops);
}

function goHome(){

    window.location.href =
    "index.html";
}

displayCrops(allCrops);