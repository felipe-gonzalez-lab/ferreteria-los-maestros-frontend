import { Link } from 'react-router-dom'
import blogs from '../data/blogs'

function Blog() {
  return (
    <main className="container py-5">
      <div className="text-center mb-5">
        <h1>Blog Ferretería Los Maestros</h1>

        <p className="lead text-muted">
          Consejos y recomendaciones para tus proyectos
          y reparaciones en el hogar.
        </p>
      </div>

      <div className="row g-4">
        {blogs.map((articulo) => (
          <div
            key={articulo.id}
            className="col-12 col-md-6"
          >
            <article className="card h-100 shadow-sm">

              <img
                src={articulo.imagen}
                alt={articulo.titulo}
                className="card-img-top"
                style={{
                  height: '250px',
                  objectFit: 'cover'
                }}
              />

              <div className="card-body d-flex flex-column">
                <span className="badge bg-secondary align-self-start mb-3">
                  {articulo.categoria}
                </span>

                <h2 className="h5 card-title">
                  {articulo.titulo}
                </h2>

                <p className="text-muted small">
                  {articulo.fecha}
                </p>

                <p className="card-text">
                  {articulo.resumen}
                </p>

                <Link
                  to={`/blog/${articulo.slug}`}
                  className="btn btn-primary mt-auto align-self-start"
                >
                  Leer artículo
                </Link>
              </div>
            </article>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Blog

// Muestra los artículos almacenados en blogs.js.
// Utiliza Bootstrap para generar tarjetas responsive.
// Cada tarjeta contiene una imagen y un enlace al artículo completo.
// objectFit cover mantiene las proporciones originales de las imágenes
// y permite que ambas tarjetas tengan una altura uniforme.