// ====================================================== global vars ======================================================
var allImages;
var layoutBox = document.querySelector(".layoutBox");
var closeBtn = document.querySelector(".fa-square-xmark");
var childBox = document.querySelector(".childBox");
var nextBtn = document.querySelector(".fa-arrow-right");
var previousBtn = document.querySelector(".fa-arrow-left");
var searchInput = document.querySelector('#searchInput');
var dropdownMenu = document.querySelector('.dropdown-menu');
var currentImgIndex = -1;

// ======================================================== APIs ========================================================
var allProducts;
async function getAllProducts() {
    var response = await fetch('https://dummyjson.com/products');
    var data = await response.json();
    allProducts = data.products;
}
var allCategories;
async function getAllCategories() {
    var response = await fetch('https://dummyjson.com/products/category-list');
    allCategories = await response.json();
    console.log(allCategories);
}
async function getAllCategoryProducts(category) {
    var response = await fetch(`https://dummyjson.com/products/category/${category}`);
    var data = await response.json();
    allProducts = data.products;
}

// ======================================================== functions ========================================================
function displayProducts(arr) {
    var cartoona = '';
    for (var i = 0; i < arr.length; i++) {
        cartoona += `
            <div class="col-sm-6 col-md-4 col-lg-3 cardd">
                <div onmouseenter = "addShadow(event)" onmouseleave = "deleteShadow(event)" class="col-inner text-center rounded-5 border">
                    <img onclick = "showLayout(event)" src="${arr[i].images[0]}" class="w-100" alt="${arr[i].title}">
                    <h4 class="p-3">${arr[i].title}</h4>
                </div>
            </div>
        `;
    }
    document.querySelector('.row').innerHTML = cartoona;
    allImages = Array.from(document.querySelectorAll('img'));
}
function displayNav(arr) {
    var cartoona = '';
    for (var i = 0; i < arr.length; i++) {
        cartoona += `
        <li><a onclick = "getCatProducts(event)" class="dropdown-item">${arr[i]}</a></li>
        `;
    }
    dropdownMenu.innerHTML = cartoona;
}
function navigateImages(direction) {
    currentImgIndex += direction;
    if ((direction == 1) && (currentImgIndex == allImages.length)) {
        // next
        currentImgIndex = 0;
    }
    else if ((direction == -1) && (currentImgIndex == -1)) {
        // previous
        currentImgIndex = allImages.length - 1;
    }
    var nextImgsrc = allImages[currentImgIndex].getAttribute("src");
    childBox.style.backgroundImage = `url(${nextImgsrc})`;
}
function showLayout(eInfo) {
    layoutBox.classList.replace("d-none", "d-flex");
    // show the clicked img in the layout
    var clickedImgSrc = eInfo.target.getAttribute("src");
    childBox.style.backgroundImage = `url(${clickedImgSrc})`;
    // set currentImgIndex for the next and previous btns
    currentImgIndex = allImages.indexOf(eInfo.target);
}
function hideLayout() {
    layoutBox.classList.replace("d-flex", "d-none");
}
function addShadow(eInfo) {
    eInfo.target.classList.add("shadow-lg")
}
function deleteShadow(eInfo) {
    eInfo.target.classList.remove("shadow-lg")
}
async function getCatProducts(eInfo) {
    await getAllCategoryProducts(eInfo.target.innerHTML);
    displayProducts(allProducts);
}

document.addEventListener("keyup", function (eInfo) {
    // do the logic only if the layout is shown --> only if an image is clicked
    if (layoutBox.classList.contains("d-flex")) {

        if (eInfo.key == "ArrowRight") {
            navigateImages(1);
        }
        else if (eInfo.key == "ArrowLeft") {
            navigateImages(-1);
        }
        else if (eInfo.key == "Escape") {
            hideLayout();
        }
    }
})

// search
searchInput.addEventListener('input', function (eInfo) {
    var searchArray = [];
    var searchTxt = searchInput.value;
    for (var i = 0; i < allProducts.length; i++) {
        if (allProducts[i].title.toLowerCase().includes(searchTxt.toLowerCase())) {
            searchArray.push(allProducts[i])
        }
    }
    displayProducts(searchArray);
})

childBox.addEventListener("click", function (eInfo) {
    eInfo.stopPropagation();
})

async function initApp() {
    await getAllCategories();
    displayNav(allCategories);
    await getAllProducts();
    displayProducts(allProducts);
}

initApp();











