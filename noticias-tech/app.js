let articulosOriginales = [];

async function cargarNoticias() {
  try {
    const respuesta = await fetch('/api/noticias');
    const datos = await respuesta.json();

    const contenedores = document.getElementById('noticias');
    contenedores.innerHTML = '<p class="cargando">Cargando noticias...</p>';

    if (!datos.articles || datos.articles.length === 0) {
      contenedores.innerHTML = '<p>No se encontraron noticias.</p>';
      return;
    }

    articulosOriginales = datos.articles.slice(0, 20);
    mostrarNoticias(articulosOriginales);
  } catch (error) {
    console.error("Error al cargar noticias:", error);
    document.getElementById('noticias').innerHTML = 
      '<p style="color:red;">Error al cargar las noticias.</p>';
  }
}

function mostrarNoticias(articulos) {
  const contenedores = document.getElementById('noticias');
  contenedores.innerHTML = '';

  if (articulos.length === 0) {
    contenedores.innerHTML = '<p class="no-results">No se encontraron noticias con ese término.</p>';
    return;
  }

  articulos.forEach(noticia => {
    const imagen = noticia.urlToImage 
      ? noticia.urlToImage 
      : "https://via.placeholder.com/400x200?text=Sin+imagen";

    const fuente = noticia.source?.name || 'Fuente desconocida';

    contenedores.innerHTML += `
      <article class="noticia">
        <img src="${imagen}" alt="${noticia.title}" onerror="this.src='https://via.placeholder.com/400x200?text=Error+imagen'">
        <div class="contenidos">
          <h2 class="titulo">
            <a href="${noticia.url}" target="_blank">${noticia.title}</a>
          </h2>
          <p class="descripcion">${noticia.description || 'Sin descripción.'}</p>
          <p class="fecha">${new Date(noticia.publishedAt).toLocaleString('es-ES')}</p>
          <p class="fuente">Fuente: ${fuente}</p>
        </div>
      </article>
    `;
  });
}

function filtrarNoticias() {
  const termino = document.getElementById('buscador').value.toLowerCase();
  if (!termino) {
    mostrarNoticias(articulosOriginales);
    return;
  }

  const filtrados = articulosOriginales.filter(noticia =>
    noticia.title.toLowerCase().includes(termino) ||
    noticia.description?.toLowerCase().includes(termino)
  );

  mostrarNoticias(filtrados);
}

function cambiarTema() {
  const html = document.documentElement;
  const esOscuro = html.getAttribute('data-theme') === 'dark';
  
  if (esOscuro) {
    html.setAttribute('data-theme', 'light');
    document.getElementById('modo-oscuro').textContent = '🌙 Modo Oscuro';
  } else {
    html.setAttribute('data-theme', 'dark');
    document.getElementById('modo-oscuro').textContent = '☀️ Modo Claro';
  }
}

cargarNoticias();
setInterval(cargarNoticias, 300000);