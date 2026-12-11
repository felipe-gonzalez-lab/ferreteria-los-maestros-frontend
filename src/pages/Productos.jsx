
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import categorias from '../data/categorias.json'
import TarjetaProducto from '../components/TarjetaProducto'

function Productos({ productos, agregarAlCarrito }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [busqueda, setBusqueda] = useState('')

  const categoriaURL = searchParams.get('categoria')

  const categoriaSeleccionada = categorias.some(
    (categoria) => categoria.categoria === categoriaURL
  )
    ? categoriaURL
    : 'Todas'

  function cambiarCategoria(nuevaCategoria) {
    const nuevosParametros = new URLSearchParams(searchParams)

    if (nuevaCategoria === 'Todas') {
      nuevosParametros.delete('categoria')
    } else {
      nuevosParametros.set('categoria', nuevaCategoria)
    }

    setSearchParams(nuevosParametros)
  }

  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriaSeleccionada === 'Todas' ||
      producto.categoria === categoriaSeleccionada

    const coincideBusqueda = producto.nombre
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase())

    return coincideCategoria && coincideBusqueda
  })

  return (
    <main className="container py-5">
      <h2>Catálogo de productos</h2>

      <p className="lead">
        Encuentra herramientas, materiales de construcción
        y artículos de ferretería para tus proyectos.
      </p>

      <div className="row mb-4 g-3">
        <div className="col-12 col-md-6">
          <label htmlFor="filtroCategoria" className="form-label">
            Filtrar por categoría
          </label>

          <select
            id="filtroCategoria"
            className="form-select"
            value={categoriaSeleccionada}
            onChange={(evento) =>
              cambiarCategoria(evento.target.value)
            }
          >
            <option value="Todas">Todas las categorías</option>

            {categorias.map((categoria) => (
              <option
                key={categoria.categoria}
                value={categoria.categoria}
              >
                {categoria.categoria}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="buscarProducto" className="form-label">
            Buscar producto
          </label>

          <input
            id="buscarProducto"
            type="search"
            className="form-control"
            placeholder="Ejemplo: martillo, cemento, taladro..."
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
          />
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="mb-0" role="status">
          Productos encontrados: <strong>{productosFiltrados.length}</strong>
        </p>

        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={() => {
            cambiarCategoria('Todas')
            setBusqueda('')
          }}
          disabled={categoriaSeleccionada === 'Todas' && busqueda === ''}
        >
          Limpiar filtros
        </button>
      </div>

      {productosFiltrados.length === 0 ? (
        <div className="alert alert-info" role="status">
          No se encontraron productos con los filtros seleccionados.
        </div>
      ) : (
        <div className="row g-4">
          {productosFiltrados.map((producto) => (
            <TarjetaProducto
              key={producto.codigo}
              producto={producto}
              agregarAlCarrito={agregarAlCarrito}
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default Productos

// Página del catálogo de productos de Ferretería Los Maestros.
//
// useSearchParams permite obtener y modificar los parámetros
// de búsqueda presentes en la URL mediante React Router.
//
// La categoría seleccionada se obtiene directamente desde la URL,
// permitiendo acceder al catálogo filtrado desde la página de inicio.
//
// Se verifica que la categoría exista en categorias.json.
// Si no existe o no se proporciona, se muestran todas las categorías.
//
// cambiarCategoria actualiza el filtro y la URL del navegador.
//
// La búsqueda por nombre continúa funcionando mediante useState.
//
// Ambos filtros pueden utilizarse simultáneamente.
//
// TarjetaProducto permite reutilizar la presentación de productos
// y mantener la funcionalidad de agregar productos al carrito.
