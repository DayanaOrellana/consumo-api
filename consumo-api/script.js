const contenedor = document.getElementById("libros");

const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': '229a1b5d05msh21ea346f263378fp175327jsn29c68b4b7de4', // tu clave de RapidAPI
    'x-rapidapi-host': 'book-recommender1.p.rapidapi.com'
  }
};

fetch('https://book-recommender1.p.rapidapi.com/recommend/random', options)
  .then(response => {
    if (!response.ok) throw new Error("Error HTTP: " + response.status);
    return response.json();
  })
  .then(data => {
    console.log("📌 Datos recibidos:", data);

    document.getElementById("loading").style.display = "none";

    // Buscar dónde está el array de libros
    let libros = data.books || data.results || data || [];

    // Si no hay datos, usar mock
    if (!Array.isArray(libros) || libros.length === 0) {
      console.warn("⚠️ No se recibieron libros de la API, usando datos de prueba...");
      libros = [
        { title: "Cien Años de Soledad", description: "Una obra maestra de Gabriel García Márquez.", image: "https://covers.openlibrary.org/b/id/8377896-L.jpg" },
        { title: "1984", description: "Novela distópica de George Orwell.", image: "https://covers.openlibrary.org/b/id/7222246-L.jpg" },
        { title: "El Principito", description: "Un clásico de Antoine de Saint-Exupéry.", image: "https://covers.openlibrary.org/b/id/10522908-L.jpg" },
        { title: "Don Quijote", description: "La gran obra de Miguel de Cervantes.", image: "https://covers.openlibrary.org/b/id/8231994-L.jpg" },
        { title: "Harry Potter y la Piedra Filosofal", description: "La primera entrega de la saga de J.K. Rowling.", image: "https://covers.openlibrary.org/b/id/7984916-L.jpg" }
      ];
    }

    // Renderizar tarjetas
    libros.slice(0,5).forEach(libro => {
      const card = document.createElement("div");
      card.className = "col";
      card.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${libro.image || 'https://via.placeholder.com/150'}" class="card-img-top" alt="${libro.title}">
          <div class="card-body">
            <h5 class="card-title">${libro.title}</h5>
            <p class="card-text">${libro.description || 'Sin descripción disponible.'}</p>
          </div>
        </div>`;
      contenedor.appendChild(card);
    });
  })
  .catch(error => {
    console.error("❌ Error:", error);
    contenedor.innerHTML = "<p class='text-center text-danger'>Error al cargar los libros.</p>";
  });
