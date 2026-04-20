// === DATOS ===
const productos = [
  { nombre: "Laptop",    categoria: "Tecnología", precio: 12999 },
  { nombre: "Celular",   categoria: "Tecnología", precio: 8499  },
  { nombre: "Audífonos", categoria: "Tecnología", precio: 1200  },
  { nombre: "Playera",   categoria: "Ropa",        precio: 350   },
  { nombre: "Zapatos",   categoria: "Ropa",        precio: 950   },
  { nombre: "Chamarra",  categoria: "Ropa",        precio: 1800  },
  { nombre: "Lámpara",   categoria: "Hogar",       precio: 680   },
  { nombre: "Cafetera",  categoria: "Hogar",       precio: 1100  },
];
 
// === LÓGICA DE FILTRADO (separada del render) ===
function filtrarProductos(lista, nombre, categoria) {
  return lista.filter((producto) => {
    const coincideNombre = producto.nombre
      .toLowerCase()
      .includes(nombre.toLowerCase());
    const coincideCategoria =
      categoria === "" || producto.categoria === categoria;
    return coincideNombre && coincideCategoria;
  });
}
 
// === RENDER / UI ===
function getBadgeClass(categoria) {
  const mapa = {
    "Tecnología": "badge-tecnologia",
    "Ropa":       "badge-ropa",
    "Hogar":      "badge-hogar",
  };
  return mapa[categoria] || "badge-default";
}
 
function crearTarjeta(producto) {
  const card = document.createElement("div");
  card.classList.add("card");
 
  card.innerHTML = `
    <p class="card-name">${producto.nombre}</p>
    <p class="card-price">$${producto.precio.toLocaleString("es-MX")}</p>
    <span class="badge ${getBadgeClass(producto.categoria)}">
      ${producto.categoria}
    </span>
  `;
 
  return card;
}
 
function renderProductos(lista) {
  const grid = document.getElementById("productGrid");
  const emptyMsg = document.getElementById("emptyMessage");
  const countEl = document.getElementById("count");
 
  // Limpiar grid
  grid.innerHTML = "";
 
  // Actualizar contador
  const total = lista.length;
  countEl.textContent =
    total === 0
      ? ""
      : `${total} producto${total !== 1 ? "s" : ""} encontrado${total !== 1 ? "s" : ""}`;
 
  // Mostrar mensaje de vacío o las tarjetas
  if (total === 0) {
    emptyMsg.classList.remove("hidden");
  } else {
    emptyMsg.classList.add("hidden");
    lista.forEach((producto) => {
      grid.appendChild(crearTarjeta(producto));
    });
  }
}
 
// === EVENTOS ===
function manejarFiltros() {
  const nombre = document.getElementById("searchInput").value;
  const categoria = document.getElementById("categorySelect").value;
  const resultados = filtrarProductos(productos, nombre, categoria);
  renderProductos(resultados);
}
 
document.getElementById("searchInput").addEventListener("input", manejarFiltros);
document.getElementById("categorySelect").addEventListener("change", manejarFiltros);
 
// === INICIO ===
renderProductos(productos);