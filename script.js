// =============================
// ELEMENTS
// =============================

const menuItems = document.querySelectorAll(".menu li");
const pages = document.querySelectorAll(".page");

const themeBtn = document.getElementById("themeBtn");
const bellBtn = document.querySelector(".top-icons button:nth-child(2)");
const searchInput = document.querySelector(".search-box input");

const customerCount = document.getElementById("customersCount");
const productCount = document.getElementById("productsCount");

// =============================
// SIDEBAR NAVIGATION
// =============================

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        // Remove active class
        menuItems.forEach(btn => btn.classList.remove("active"));

        item.classList.add("active");

        // Hide all pages
        pages.forEach(page => page.classList.remove("active-page"));

        // Show selected page
        const pageId = item.dataset.page;

        document.getElementById(pageId).classList.add("active-page");

    });

});

// =============================
// COUNTER ANIMATION
// =============================

function animateCounter(element, target){

    let count = 0;

    let speed = Math.ceil(target / 100);

    const timer = setInterval(()=>{

        count += speed;

        if(count >= target){

            count = target;

            clearInterval(timer);

        }

        element.innerText = count;

    },20);

}

window.onload = ()=>{

    animateCounter(customerCount,256);

    animateCounter(productCount,1245);

};

// =============================
// DARK MODE
// =============================

let dark = true;

themeBtn.addEventListener("click",()=>{

    if(dark){

        document.body.style.background="#f4f5fb";
        document.body.style.color="#222";

        document.querySelector(".sidebar").style.background="#ffffff";

        document.querySelector(".main-content").style.background="#f4f5fb";

        document.querySelectorAll(".card").forEach(card=>{
            card.style.background="#ffffff";
            card.style.color="#222";
        });

        document.querySelectorAll(".panel").forEach(panel=>{
            panel.style.background="#ffffff";
            panel.style.color="#222";
        });

        document.querySelector(".search-box").style.background="#ffffff";

        document.querySelectorAll(".top-icons button").forEach(btn=>{
            btn.style.background="#ffffff";
            btn.style.color="#222";
        });

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

        dark=false;

    }

    else{

        location.reload();

    }

});

// =============================
// SEARCH SIDEBAR
// =============================

searchInput.addEventListener("keyup",()=>{

    let value = searchInput.value.toLowerCase();

    menuItems.forEach(item=>{

        let text=item.innerText.toLowerCase();

        if(text.includes(value)){

            item.style.display="flex";

        }

        else{

            item.style.display="none";

        }

    });

});

// =============================
// BELL ANIMATION
// =============================

bellBtn.addEventListener("click",()=>{

    bellBtn.style.transform="rotate(25deg)";

    setTimeout(()=>{

        bellBtn.style.transform="rotate(-25deg)";

    },120);

    setTimeout(()=>{

        bellBtn.style.transform="rotate(0deg)";

    },240);

});

// =============================
// CARD HOVER EFFECT
// =============================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px) scale(1)";

    });

});

// =============================
// PAGE FADE EFFECT
// =============================

pages.forEach(page=>{

    page.style.transition=".4s";

});

// =============================
// FUTURE FEATURES
// =============================

// Customers

// Inventory

// Billing

// Khata

// Suppliers

// Reports

// Settings

// Will be added later.