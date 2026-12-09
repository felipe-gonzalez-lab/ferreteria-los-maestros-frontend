
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import BadgeStock from '../components/BadgeStock'
import { calcularPrecioFinal } from '../utils/precios'

function DetalleProducto({ productos, agregarAlCarrito }) {
  const { codigo } = useParams()

  const producto = productos.find(
    (producto) => producto.codigo === codigo
  )

  if (!producto) {
    return (
      <main className="container py-5">
        <div className="alert alert-warning">
          Producto no encontrado.
        </div>

        <Link to="/productos" className="btn btn-secondary">
          Volver a productos
        </Link>
      </main>
    )
  }

  return (
    <FichaProducto
      key={producto.codigo}
      producto={producto}
      agregarAlCarrito={agregarAlCarrito}
    />
  )
}

function FichaProducto({ producto, agregarAlCarrito }) {
  const [imagenDisponible, setImagenDisponible] = useState(true)

  const rutaImagen = `${import.meta.env.BASE_URL}imagenes/productos/${producto.codigo}.jpg`

  const descuento = Number(producto.descuento) || 0

  const tieneDescuento =
    descuento > 0 && descuento <= 100

  const precioOferta = calcularPrecioFinal(producto)

  return (
    <main className="container py-5">

      <nav aria-label="Ruta de navegación">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Inicio</Link>
          </li>

          <li className="breadcrumb-item">
            <Link to="/productos">Productos</Link>
          </li>

          <li
            className="breadcrumb-item active"
            aria-current="page"
          >
            {producto.nombre}
          </li>
        </ol>
      </nav>

      <div className="row g-4">

        <div className="col-12 col-md-6">
          <div className="border rounded bg-white p-3">

            {imagenDisponible ? (
              <img
                src={rutaImagen}
                alt={producto.nombre}
                className="img-fluid w-100"
                style={{
                  maxHeight: '450px',
                  objectFit: 'contain'
                }}
                onError={() => setImagenDisponible(false)}
              />
            ) : (
              <div className="imagen-no-disponible">
                Imagen no disponible
              </div>
            )}

          </div>
        </div>

        <div className="col-12 col-md-6">

          <h1 className="mb-3">
            {producto.nombre}
          </h1>

          <p className="text-muted">
            Código: {producto.codigo}
          </p>

          {tieneDescuento && (
            <span className="badge bg-danger mb-3">
              {descuento}% de descuento
            </span>
          )}

          {tieneDescuento ? (
            <>
              <p className="text-muted text-decoration-line-through mb-1">
                ${producto.precioVenta.toLocaleString('es-CL')}
              </p>

              <h2 className="text-success fw-bold">
                ${precioOferta.toLocaleString('es-CL')}
              </h2>
            </>
          ) : (
            <h2 className="fw-bold">
              ${producto.precioVenta.toLocaleString('es-CL')}
            </h2>
          )}

          <hr />

          <p>
            <strong>Marca:</strong> {producto.marca}
          </p>

          <p>
            <strong>Categoría:</strong> {producto.categoria}
          </p>

          <p>
            <strong>Subcategoría:</strong> {producto.subcategoria}
          </p>

          <p>
            <strong>Unidad de venta:</strong> {producto.unidad}
          </p>

          <p>
            <strong>Stock disponible:</strong> {producto.stock}
          </p>

          <div className="mb-4">
            <BadgeStock
              stock={producto.stock}
              stockMinimo={producto.stockMinimo}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => agregarAlCarrito(producto)}
            disabled={producto.stock <= 0}
          >
            Añadir al carrito
          </button>

        </div>
      </div>

      {producto.descripcion && (
        <section className="mt-5">
          <h2 className="h4">
            Descripción del producto
          </h2>

          <p>{producto.descripcion}</p>
        </section>
      )}

      <div className="mt-4">
        <Link
          to="/productos"
          className="btn btn-outline-secondary"
        >
          Volver a productos
        </Link>
      </div>

    </main>
  )
}

export default DetalleProducto

/*
 * DetalleProducto.jsx - Vista individual de producto.
 *
 * Utiliza useParams de React Router DOM para obtener
 * el código del producto desde la URL.
 *
 * Busca el producto dentro del catálogo recibido
 * mediante props.
 *
 * Si el código no corresponde a un producto existente,
 * muestra un mensaje y permite volver al catálogo.
 *
 * FichaProducto presenta la información detallada
 * del producto seleccionado.
 *
 * La propiedad key permite reiniciar el estado de
 * la imagen cuando cambia el producto seleccionado.
 *
 * Reutiliza las imágenes almacenadas en la carpeta
 * public/imagenes/productos.
 *
 * Utiliza calcularPrecioFinal para mantener la misma
 * lógica de descuentos que las tarjetas del catálogo.
 *
 * Reutiliza BadgeStock para informar la disponibilidad.
 *
 * Permite añadir el producto al carrito utilizando
 * la función recibida mediante props.
 *
 * Muestra la descripción cuando está disponible
 * en los datos del producto.
 *
 * Utiliza Bootstrap para organizar la información
 * en dos columnas en pantallas medianas y grandes,
 * y en una columna en dispositivos móviles.
 *
 * Incluye una ruta de navegación mediante breadcrumb
 * y un enlace para regresar al catálogo.
 */
