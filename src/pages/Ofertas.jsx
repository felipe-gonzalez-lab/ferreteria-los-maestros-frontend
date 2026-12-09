
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { calcularPrecioFinal } from '../utils/precios'

function TarjetaOferta({ producto, agregarAlCarrito }) {
  const [imagenDisponible, setImagenDisponible] = useState(true)

  const rutaImagen = `${import.meta.env.BASE_URL}imagenes/productos/${producto.codigo}.jpg`

  const rutaDetalle = `/productos/${producto.codigo}`

  return (
    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm">

        <Link
          to={rutaDetalle}
          className="text-decoration-none text-dark"
          aria-label={`Ver detalle de ${producto.nombre}`}
        >
          <div className="contenedor-imagen-producto">
            {imagenDisponible ? (
              <img
                src={rutaImagen}
                alt={producto.nombre}
                className="imagen-producto"
                loading="lazy"
                onError={() => setImagenDisponible(false)}
              />
            ) : (
              <div className="imagen-no-disponible">
                Imagen no disponible
              </div>
            )}
          </div>
        </Link>

        <div className="card-body d-flex flex-column">
          <span className="badge bg-danger align-self-start mb-3">
            {producto.descuento}% de descuento
          </span>

          <h3 className="card-title h5">
            <Link
              to={rutaDetalle}
              className="text-decoration-none text-dark"
            >
              {producto.nombre}
            </Link>
          </h3>

          <p className="card-text text-muted">
            {producto.categoria}
          </p>

          <p className="mb-1">
            Precio normal:{' '}
            <span className="text-decoration-line-through">
              ${producto.precioVenta.toLocaleString('es-CL')}
            </span>
          </p>

          <p className="fs-5 fw-bold text-success mb-2">
            ${calcularPrecioFinal(producto).toLocaleString('es-CL')}
          </p>

          <p className="text-muted small">
            Stock disponible: {producto.stock}
          </p>

          <div className="mt-auto d-flex flex-wrap gap-2">
            <Link
              to={rutaDetalle}
              className="btn btn-outline-primary"
            >
              Ver detalle
            </Link>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => agregarAlCarrito(producto)}
              disabled={producto.stock <= 0}
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Ofertas({ productos = [], agregarAlCarrito }) {
  const productosEnOferta = productos.filter(
    (producto) =>
      Number(producto.descuento) > 0 &&
      Number(producto.descuento) <= 100 &&
      producto.stock > 0
  )

  return (
    <main className="container py-5">
      <h2 className="mb-3">Ofertas</h2>

      <p className="lead">
        Descubre los productos con descuentos especiales
        de Ferretería Los Maestros.
      </p>

      {productosEnOferta.length === 0 ? (
        <div className="alert alert-info" role="status">
          Actualmente no hay productos en oferta.
          Puedes revisar nuestro catálogo completo.
        </div>
      ) : (
        <>
          <p>
            Productos en oferta:{' '}
            <strong>{productosEnOferta.length}</strong>
          </p>

          <div className="row g-4">
            {productosEnOferta.map((producto) => (
              <TarjetaOferta
                key={producto.codigo}
                producto={producto}
                agregarAlCarrito={agregarAlCarrito}
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-4">
        <Link to="/productos" className="btn btn-primary">
          Explorar productos
        </Link>
      </div>

      <p className="text-muted small mt-4">
        Los descuentos se muestran según su configuración
        en el catálogo. Esta aplicación es una demostración académica.
      </p>
    </main>
  )
}

export default Ofertas

/*
 * Ofertas.jsx - Página de ofertas de Ferretería Los Maestros.
 *
 * Recibe el catálogo de productos y la función
 * agregarAlCarrito desde App.jsx mediante props.
 *
 * Filtra los productos que tienen un descuento
 * válido mayor que cero y hasta cien.
 *
 * Muestra únicamente productos con stock disponible.
 *
 * TarjetaOferta es un componente encargado de
 * presentar individualmente cada producto en oferta.
 *
 * Utiliza useState para controlar la disponibilidad
 * de la imagen de cada producto.
 *
 * Construye la ruta de la imagen utilizando
 * el código único del producto y BASE_URL de Vite.
 *
 * Reutiliza las imágenes almacenadas en la carpeta
 * public/imagenes/productos.
 *
 * Si una imagen no puede cargarse, muestra
 * el mensaje Imagen no disponible.
 *
 * Reutiliza los estilos existentes de las
 * imágenes del catálogo de productos.
 *
 * Importa calcularPrecioFinal desde utils/precios.js
 * para obtener el precio promocional.
 *
 * Presenta el precio original, el porcentaje
 * de descuento, el precio final y el stock.
 *
 * Utiliza Link de React Router DOM para navegar
 * hacia la vista individual del producto.
 *
 * Permite acceder al detalle haciendo clic
 * en la imagen, el nombre o el botón Ver detalle.
 *
 * Incorpora el botón Añadir al carrito para
 * comprar directamente desde la página de Ofertas.
 *
 * Reutiliza la función agregarAlCarrito de App.jsx
 * para mantener un único carrito de compras.
 *
 * Deshabilita el botón de compra cuando
 * el producto no tiene stock disponible.
 *
 * Utiliza Bootstrap para organizar los botones
 * y adaptar las tarjetas a diferentes pantallas.
 *
 * Si no hay productos en oferta,
 * muestra un mensaje informativo.
 *
 * Mantiene el enlace general hacia el catálogo.
 *
 * El uso de la función compartida permite
 * mantener consistente el cálculo de precios.
 */
