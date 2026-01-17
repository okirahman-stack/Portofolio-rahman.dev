const projectImages = document.querySelectorAll('.project-img');

projectImages.forEach((img) => {
    img.addEventListener('mousedown', function() {
        this.style.transform = "scale(0.95)";
    });

    img.addEventListener('mouseup', function() {
        this.style.transform = "scale(2.0)";
    });

    img.addEventListener('click', function() {
        console.log("Melihat proyek: " + this.alt);
    });
});