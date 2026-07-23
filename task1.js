const buttons = document.querySelectorAll(".button");
const searchInput = document.querySelector('input[type="text"]');
const cardsContainer = document.getElementById("b");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.querySelector(".close");

let activeCategory = "All";
var images=[{
    src:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    title:"Boat",
    cat:"Nature",
},
{
    src:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    title:"Jungle",
    cat:"Nature",
},
{
    src:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    title:"River",
    cat:"Nature",
},
{
    src:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2",
    title:"Glass",
    cat:"Artitechure",
},
{
    src:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    title:"BurjKhalifa",
    cat:"Artitechure",
},
{
    src:"https://images.unsplash.com/photo-1494526585095-c41746248156",
    title:"Town",
    cat:"Artitechure",
},
{
    src:"https://images.unsplash.com/photo-1518770660439-4636190af475",
    title:"MotherBoard",
    cat:"Tech",
},
{
    src:"https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    title:"Programmers",
    cat:"Tech",
},
{
    src:"https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title:"Programing",
    cat:"Tech",
},
{
    src:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    title:"Laptop",
    cat:"Tech",
},
]
function preloadImages() {
    images.forEach(img => {
        const image = new Image();
        image.src = img.src;
    });
}


preloadImages();
function filterCards() {
    let searchValue = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let title = card.dataset.title.toLowerCase();
        let category = card.dataset.category;

        let matchTitle = title.includes(searchValue);
        let matchCategory = activeCategory === "All" || category === activeCategory;

        if (matchTitle && matchCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
buttons.forEach(button => {
    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        activeCategory = button.innerText;

        filterCards();
    });
});

searchInput.addEventListener("input", () => {
    filterCards();
});
function displayImages() {
    let container = document.getElementById("b");

    images.forEach(image => {
        let card = document.createElement("div");

        card.className = "card";
        card.setAttribute("data-title", image.title);
        card.setAttribute("data-category", image.cat);

        card.innerHTML = `
            <img src="${image.src}" class="Image">
            <p class="title">${image.title}</p>
            <p class="cat">${image.cat}</p>
        `;

        container.appendChild(card);
    });
}


document.addEventListener("click", function(e){

    if(e.target.classList.contains("Image")){

        lightbox.style.display = "flex";

        lightboxImg.src = e.target.src;
    }

});


closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});


lightbox.addEventListener("click",(e)=>{

    if(e.target === lightbox){
        lightbox.style.display="none";
    }

});


document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){
        lightbox.style.display="none";
    }

});
buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    });
});
displayImages();