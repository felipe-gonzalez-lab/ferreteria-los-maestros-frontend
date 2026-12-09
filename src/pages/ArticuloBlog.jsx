import { Link, useParams } from 'react-router-dom'
import blogs from '../data/blogs'

function ArticuloBlog() {
  const { slug } = useParams()

  const articulo = blogs.find(
    (blog) => blog.slug === slug
  )

  if (!articulo) {
    return (
      <main className="container py-5 text-center">
        <h1>Artículo no encontrado</h1>

        <p>
          La publicación que estás buscando no está disponible.
        </p>

        <Link to="/blog" className="btn btn-primary">
          Volver al blog
        </Link>
      </main>
    )
  }

  return (
    <main className="container py-5">
      <article className="mx-auto" style={{ maxWidth: '850px' }}>

        <div className="mb-4">
          <Link to="/blog" className="btn btn-outline-secondary">
            ← Volver al blog
          </Link>
        </div>

        <span className="badge bg-secondary mb-3">
          {articulo.categoria}
        </span>

        <h1 className="mb-3">
          {articulo.titulo}
        </h1>

        <p className="text-muted mb-4">
          Publicado el {articulo.fecha}
        </p>

        <img
          src={articulo.imagen}
          alt={articulo.titulo}
          className="img-fluid rounded mb-4 w-100"
          style={{
            maxHeight: '400px',
            objectFit: 'cover'
          }}
        />

        <p className="lead">
          {articulo.resumen}
        </p>

        <hr className="my-4" />

        {articulo.contenido.map((parrafo, indice) => (
          <p key={indice}>
            {parrafo}
          </p>
        ))}

        <div className="mt-5">
          <Link to="/blog" className="btn btn-primary">
            Ver más artículos
          </Link>
        </div>

      </article>
    </main>
  )
}

export default ArticuloBlog

// Muestra el contenido completo del artículo seleccionado.
// Utiliza useParams para identificar la publicación mediante su slug.
// Controla el acceso a artículos inexistentes.
// Reutiliza la imagen asociada al artículo en blogs.js.
// La imagen se adapta al ancho de la pantalla mediante Bootstrap.
// Permite regresar a la página principal del blog.