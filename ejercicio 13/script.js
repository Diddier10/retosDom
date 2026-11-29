const mainImage = document.getElementById('main-image');
const imageTitle = document.getElementById('image-title');

const thumbnails = document.querySelectorAll('.thumbnail');

thumbnails.forEach(function(thumbnail){
    thumbnail.addEventListener('click', function(){
        const selectedImage = thumbnail.querySelector('img');
        mainImage.src = selectedImage.src;
        mainImage.alt = selectedImage.alt;
        imageTitle.textContent = thumbnail.dataset.title;
        thumbnails.forEach(function(item){
            item.classList.remove('activa');

        });
        thumbnail.classList.add('activa');
    });
});