
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BadgeStock from './BadgeStock'
import { calcularPrecioFinal } from '../utils/precios'

function TarjetaProducto({ producto, agregarAlCarrito }) {
  const [imagenDisponible, setImagenDisponible] = useState(true)

  const rutaImagen = `${import.meta.env.BASE_URL}imagenes/productos/${producto.codigo}.jpg`

  const rutaDetalle = `/productos/${producto.codigo}`

  const descuento = Number(producto.descuento) || 0

  const tieneDescuento =
    descuento > 0 && descuento <= 100

  const precioOferta = calcularPrecioFinal(producto)

  return (
    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100">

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
          {tieneDescuento && (
            <span className="badge bg-danger align-self-start mb-3">
              {descuento}% de descuento
            </span>
          )}

          <h3 className="card-title h5">
            <Link
              to={rutaDetalle}
              className="text-decoration-none text-dark"
            >
              {producto.nombre}
            </Link>
          </h3>

          <p className="card-text">
            <strong>Código:</strong> {producto.codigo}
          </p>

          <p className="card-text">
            <strong>Marca:</strong> {producto.marca}
          </p>

          {tieneDescuento ? (
            <>
              <p className="card-text mb-1">
                <strong>Precio normal:</strong>{' '}
                <span className="text-decoration-line-through">
                  ${producto.precioVenta.toLocaleString('es-CL')}
                </span>
              </p>

              <p className="card-text text-success fw-bold">
                Precio oferta: ${precioOferta.toLocaleString('es-CL')}
              </p>
            </>
          ) : (
            <p className="card-text">
              <strong>Precio:</strong>{' '}
              ${producto.precioVenta.toLocaleString('es-CL')}
            </p>
          )}

          <p className="card-text">
            <strong>Stock:</strong> {producto.stock} unidades
          </p>

          <p className="card-text">
            <BadgeStock
              stock={producto.stock}
              stockMinimo={producto.stockMinimo}
            />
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
              disabled={producto.stock === 0}
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TarjetaProducto

/*
 * TarjetaProducto.jsx - Tarjeta individual del catálogo.
 *
 * Recibe los datos del producto mediante props.
 *
 * Construye automáticamente la ruta de la imagen
 * utilizando el código único de cada producto.
 *
 * BASE_URL permite respetar la ruta base del
 * proyecto configurada en Vite.
 *
 * Las imágenes se almacenan en la carpeta
 * public/imagenes/productos en formato JPG.
 *
 * Utiliza useState para controlar la disponibilidad
 * de la imagen correspondiente al producto.
 *
 * Si la imagen no existe o no puede cargarse,
 * muestra el mensaje Imagen no disponible.
 *
 * Utiliza loading="lazy" para cargar las imágenes
 * cuando se aproximan al área visible del navegador.
 *
 * Muestra nombre, código, marca, precio y stock.
 *
 * Utiliza BadgeStock para indicar la disponibilidad.
 *
 * Importa calcularPrecioFinal desde utils/precios.js.
 *
 * La función compartida calcula el precio
 * promocional cuando existe un descuento válido.
 *
 * Cuando el producto tiene descuento, muestra
 * el porcentaje, el precio original tachado
 * y el precio final de oferta.
 *
 * Los productos sin descuento mantienen
 * su presentación y precio habitual.
 *
 * Utiliza Link de React Router DOM para navegar
 * hacia la vista individual del producto.
 *
 * La ruta dinámica se construye utilizando
 * el código único del producto.
 *
 * Permite acceder al detalle haciendo clic
 * en la imagen, el nombre o el botón Ver detalle.
 *
 * Conserva el botón Añadir al carrito
 * y su restricción cuando no existe stock.
 *
 * Utiliza Bootstrap para organizar los botones
 * y adaptarlos a diferentes tamaños de pantalla.
 *
 * Centralizar el cálculo evita repetir
 * la misma fórmula en distintos componentes.
 */
