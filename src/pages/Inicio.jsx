
import { Link } from 'react-router-dom'

const categorias = [
  {
    nombre: 'Construcción',
    filtro: 'Materiales de Construcción',
    imagen: 'construcción.jpeg'
  },
  {
    nombre: 'Herramientas manuales',
    filtro: 'Herramientas Manuales',
    imagen: 'herramientas.jpg'
  },
  {
    nombre: 'Gasfitería',
    filtro: 'Gasfitería',
    imagen: 'gasfiteria.jpg'
  },
  {
    nombre: 'Electricidad',
    filtro: 'Electricidad',
    imagen: 'electricidad.jpg'
  },
  {
    nombre: 'Ferretería general',
    filtro: 'Varios / Ferretería general',
    imagen: 'ferreteria-general.jpeg'
  }
]

function Inicio() {
  const rutaImagenes = `${import.meta.env.BASE_URL}imagenes/inicio/`

  return (
    <main className="container py-5">

      <section className="bg-light rounded-3 p-4 p-lg-5 mb-5">
        <div className="row align-items-center g-4">

          <div className="col-12 col-lg-6">
            <span className="text-secondary fw-semibold">
              22 años de trayectoria
            </span>

            <h1 className="display-5 fw-bold mt-2 mb-3">
              Todo para tus proyectos
            </h1>

            <p className="lead">
              Bienvenido a Ferretería Los Maestros.
              Encuentra materiales de construcción, herramientas
              y artículos de ferretería para construir,
              reparar y mejorar tu hogar.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <Link to="/productos" className="btn btn-primary">
                Ver productos
              </Link>

              <Link to="/ofertas" className="btn btn-outline-primary">
                Ver ofertas
              </Link>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <img
              src={`${rutaImagenes}banner-inicio.jpg`}
              alt="Materiales y herramientas de Ferretería Los Maestros"
              className="img-fluid rounded-3 w-100"
            />
          </div>

        </div>
      </section>

      <section className="mb-5">
        <h2 className="text-center mb-3">
          Nuestras categorías
        </h2>

        <p className="text-center text-secondary mb-4">
          Encuentra todo lo que necesitas para tu próximo proyecto.
        </p>

        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3">

          {categorias.map((categoria) => (
            <div className="col" key={categoria.nombre}>

              <Link
                to={`/productos?categoria=${encodeURIComponent(categoria.filtro)}`}
                className="text-decoration-none text-dark"
              >
                <div className="card h-100 shadow-sm tarjeta-categoria">

                  <img
                    src={`${rutaImagenes}${categoria.imagen}`}
                    alt={categoria.nombre}
                    className="card-img-top imagen-categoria"
                  />

                  <div className="card-body text-center">
                    <h3 className="h6 mb-0">
                      {categoria.nombre}
                    </h3>
                  </div>

                </div>
              </Link>

            </div>
          ))}

        </div>

        <div className="text-center mt-4">
          <Link to="/productos" className="btn btn-outline-primary">
            Explorar catálogo completo
          </Link>
        </div>
      </section>

      <section className="mb-5">
        <h2>Sobre nosotros</h2>

        <p>
          Somos una ferretería familiar ubicada en La Serena,
          con 22 años de trayectoria, comprometida con ofrecer
          productos de calidad y una atención personalizada.
        </p>

        <Link
          to="/nosotros-contacto"
          className="btn btn-outline-primary"
        >
          Conoce nuestra ferretería
        </Link>
      </section>

      <section className="mb-5">
        <h2>Consejos y novedades</h2>

        <p>
          Encuentra recomendaciones y consejos prácticos
          para tus proyectos de construcción, reparación
          y mantenimiento del hogar.
        </p>

        <Link to="/blog" className="btn btn-outline-primary">
          Visitar blog
        </Link>
      </section>

      <section>
        <h2>Contacto</h2>

        <p>
          Estamos disponibles para ayudarte con tus proyectos
          y resolver tus consultas.
        </p>

        <Link
          to="/nosotros-contacto"
          className="btn btn-outline-primary"
        >
          Contáctanos
        </Link>
      </section>

    </main>
  )
}

export default Inicio

// Página principal de Ferretería Los Maestros.
//
// Presenta el negocio y sus principales categorías.
//
// Las categorías se generan dinámicamente mediante map.
//
// La propiedad nombre corresponde al texto visible
// en cada tarjeta.
//
// La propiedad filtro contiene el nombre exacto
// de la categoría registrada en categorias.json.
//
// encodeURIComponent permite enviar correctamente
// los espacios, tildes y caracteres especiales en la URL.
//
// Los enlaces permiten acceder directamente al catálogo
// con la categoría correspondiente seleccionada.
//
// Bootstrap permite adaptar la distribución
// a distintas dimensiones de pantalla.
