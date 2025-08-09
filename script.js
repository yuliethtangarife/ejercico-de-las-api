document.addEventListener("DOMContentLoaded", cargarGaleria);

function cargarGaleria() {
  fetch("https://jsonplaceholder.typicode.com/photos?_limit=10")
    .then(response => response.json())
    .then(data => {
      const gallery = document.getElementById("gallery");

      data.forEach(foto => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
          <img src="${foto.thumbnailUrl}" alt="${foto.title}">
          <p>${foto.title}</p>
        `;

        gallery.appendChild(card);
      });
    })
    .catch(error => {
      console.error("Error al cargar las imágenes:", error);
    });
}
