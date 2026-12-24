const stars=document.getElementById("stars");

for (let i=0;i<150;i++){
    const star=document.createElement("div");

    star.className="star";

    const size=Math.random()*2+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random() *5+ "s";

    stars.appendChild(star);
}

const viewer = document.getElementById("image-viewer");

if (viewer) {
    const expandedImage = document.getElementById("expanded-image");
    const images = document.querySelectorAll(".gallery img");

    images.forEach(function(image) {
        image.addEventListener("click", function() {
            expandedImage.src = image.src;
            viewer.showModal();
        });
    });

    document.getElementById("close-viewer")
        .addEventListener("click", function() {
            viewer.close();
        });

    viewer.addEventListener("click", function(event) {
        if (event.target === viewer) {
            viewer.close();
        }
    });
}

const comicViewer = document.querySelector(".comic-viewer");

if (comicViewer) {

    const prefix = comicViewer.dataset.prefix;
    const totalPages = Number(comicViewer.dataset.pages);

    const comicImage = document.getElementById("comic-image");
    const pageNumber = document.getElementById("page-number");
    const prevPage = document.getElementById("prev-page");
    const nextPage = document.getElementById("next-page");

    let currentPage = 1;

    function showPage() {

        const number = String(currentPage).padStart(2, "0");

        comicImage.src = prefix + number + ".PNG";
        comicImage.alt = "漫画" + currentPage + "ページ目";

        pageNumber.textContent = currentPage + " / " + totalPages;

        prevPage.disabled = currentPage === 1;
        nextPage.disabled = currentPage === totalPages;
    }

    prevPage.addEventListener("click", function() {
        if (currentPage > 1) {
            currentPage--;
            showPage();
        }
    });

    nextPage.addEventListener("click", function() {
        if (currentPage < totalPages) {
            currentPage++;
            showPage();
        }
    });

    showPage();
}