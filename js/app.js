const pages = document.querySelectorAll(".page");

const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const counter = document.getElementById("counter");

let current = 0;

function showPage(index){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

    counter.textContent =
    `${index + 1} / ${pages.length}`;
}

nextBtn.addEventListener("click",()=>{

    if(current < pages.length - 1){

        current++;

        showPage(current);
    }
});

prevBtn.addEventListener("click",()=>{

    if(current > 0){

        current--;

        showPage(current);
    }
});

let startX = 0;

document.addEventListener("touchstart",(e)=>{

    startX = e.touches[0].clientX;

});

document.addEventListener("touchend",(e)=>{

    let endX = e.changedTouches[0].clientX;

    let diff = startX - endX;

    if(diff > 50){

        if(current < pages.length - 1){

            current++;

            showPage(current);
        }
    }

    if(diff < -50){

        if(current > 0){

            current--;

            showPage(current);
        }
    }

});