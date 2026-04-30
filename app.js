const sites = [
  {
    name: "Estudio Nómada",
    category: "diseño",
    image: "https://picsum.photos/300/200?1"
  },
  {
    name: "Tech World",
    category: "tecnologia",
    image: "https://picsum.photos/300/200?2"
  },
  {
    name: "Blog Creativo",
    category: "blogs",
    image: "https://picsum.photos/300/200?3"
  },
  {
    name: "palomino mar y rio",
    category: "tour",
    image: "images.jpg",
  }
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const categories = document.querySelectorAll("#categories li");

let currentCategory = "todos";

// Renderizar tarjetas
function renderSites() {
  grid.innerHTML = "";

  const filtered = sites.filter(site => {
    return (
      (currentCategory === "todos" || site.category === currentCategory) &&
      site.name.toLowerCase().includes(search.value.toLowerCase())
    );
  });

  filtered.forEach(site => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${site.image}">
      <div class="card-content">
        <h4>${site.name}</h4>
        <p>${site.category}</p>
        <button>Ver sitio</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

// Eventos
search.addEventListener("input", renderSites);

categories.forEach(cat => {
  cat.addEventListener("click", () => {
    currentCategory = cat.dataset.cat;
    renderSites();
  });
});

// Inicial
renderSites();