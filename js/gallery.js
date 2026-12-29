fetch("https://avachkov.github.io/tonika78/gallery.json")
    .then(response => response.json())
    .then(data => {

        function loadGallery(category) {
            const gallery = document.getElementById(`${category}-gallery-grid`);

            const images = data.images.filter(image => image.category === category);

            images.forEach(image => {
                const figure = document.createElement("figure");
                figure.className = "gallery-item";

                const img = document.createElement("img");
                img.src = `https://avachkov.github.io/tonika78/images/${image.category}/${image.filename}`;
                img.alt = image.alt;
                img.onclick = () => openLightbox(img);

                const caption = document.createElement("figcaption");
                caption.textContent = image.caption;

                figure.appendChild(img);
                figure.appendChild(caption);

                gallery.appendChild(figure);
            });
        }

        loadGallery("windows");
        loadGallery("doors");
        loadGallery("blinds");
    });