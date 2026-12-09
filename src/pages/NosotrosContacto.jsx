import MapaUbicacion from '../components/MapaUbicacion'

function NosotrosContacto() {
  return (
    <main className="container py-5">
      <h1 className="mb-4">Nosotros y contacto</h1>

      <section className="mb-5">
        <h2 className="h3 mb-3">Sobre nosotros</h2>

        <div className="row g-4 align-items-center">
          <div className="col-12 col-md-6">
            <p>
              Ferretería Los Maestros es un negocio familiar ubicado
              en La Serena, Región de Coquimbo, con 22 años de
              trayectoria en el rubro ferretero.
            </p>

            <p>
              Nuestro equipo está conformado por su dueño,
              su hijo y dos empleados de planta, quienes trabajan
              para brindar una atención cercana a nuestros clientes.
            </p>

            <p>
              Nos especializamos en la venta de materiales de
              construcción, herramientas eléctricas y manuales,
              productos de gasfitería, electricidad y artículos
              de ferretería general.
            </p>

            <p>
              Contamos con un catálogo de más de 800 referencias,
              orientado a satisfacer las necesidades de particulares,
              maestros de obra y contratistas.
            </p>

            <p className="mb-0">
              Nuestro compromiso es ofrecer una atención cercana,
              facilitar tus compras y ayudarte a encontrar los
              productos adecuados para cada proyecto.
            </p>
          </div>

          <div className="col-12 col-md-6">
            <img
              src="/imagenes/contacto.jpg"
              alt="Ferretería Los Maestros"
              className="img-fluid rounded shadow-sm w-100"
              style={{
                maxHeight: '450px',
                objectFit: 'contain'
              }}
            />
          </div>
        </div>
      </section>

      <hr className="my-5" />

      <section className="mb-5">
        <h2 className="h3 mb-3">Contáctanos</h2>

        <p className="mb-4">
          Si tienes dudas sobre nuestros productos, necesitas
          orientación para realizar una compra o quieres conocer
          más sobre nuestra ferretería, puedes comunicarte con
          nosotros a través de los siguientes medios.
        </p>

        <div className="row g-4">
          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h5 mb-3">Dirección</h3>

                <p className="mb-0">
                  Avenida Balmaceda 1250
                  <br />
                  La Serena, Región de Coquimbo
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h5 mb-3">Teléfono</h3>

                <p className="mb-0">
                  +56 51 234 5678
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h5 mb-3">Facebook</h3>

                <p className="mb-0">
                  Ferretería Los Maestros La Serena
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h5 mb-3">Instagram</h3>

                <p className="mb-0">
                  @ferreterialosmaestros
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="my-5" />

      <section className="mb-5">
        <h2 className="h3 mb-3">Nuestra ubicación</h2>

        <p className="mb-4">
          Encuéntranos en Avenida Balmaceda 1250,
          La Serena, Región de Coquimbo.
          Utiliza el mapa interactivo para conocer
          nuestra ubicación.
        </p>

        <div className="rounded shadow-sm">
          <MapaUbicacion />
        </div>
      </section>
    </main>
  )
}

export default NosotrosContacto


/*
  EXPLICACIÓN DEL ARCHIVO NOSOTROSCONTACTO.JSX

  - Este componente reúne las secciones Nosotros,
    Contacto y Nuestra ubicación en una sola página.

  - Se importa el componente MapaUbicacion desde
    la carpeta components.

  - La sección Sobre nosotros presenta la historia,
    trayectoria, ubicación, equipo de trabajo y actividad
    comercial de Ferretería Los Maestros.

  - La información de la empresa se basa en el documento
    de contexto del proyecto académico.

  - La imagen de la ferretería se obtiene desde el archivo
    contacto.jpg, ubicado en la carpeta public/imagenes.

  - La clase img-fluid permite que la imagen se adapte
    automáticamente al tamaño de la pantalla.

  - La clase rounded agrega bordes redondeados a la imagen.

  - La clase shadow-sm agrega una sombra suave.

  - La clase w-100 permite aprovechar el ancho disponible
    de la columna.

  - La propiedad maxHeight limita la altura máxima
    de la imagen a 450 píxeles.

  - La propiedad objectFit: contain permite mantener
    las proporciones de la imagen sin recortarla
    ni deformarla.

  - La sección Contáctanos presenta la dirección,
    teléfono y redes sociales de la empresa.

  - La dirección exacta, teléfono y redes sociales son
    datos ficticios utilizados para el proyecto académico.

  - Se utilizan tarjetas de Bootstrap para organizar
    visualmente los medios de contacto.

  - El sistema de columnas de Bootstrap permite adaptar
    la página a diferentes tamaños de pantalla.

  - En computadores y tabletas, el texto y la imagen
    se muestran uno al lado del otro.

  - En teléfonos móviles, la imagen se muestra
    debajo del texto.

  - La sección Nuestra ubicación incorpora un mapa
    interactivo mediante el componente MapaUbicacion.

  - El mapa utiliza Leaflet y OpenStreetMap.

  - El mapa permite visualizar la ubicación de la tienda,
    desplazarse y modificar el nivel de zoom.

  - El mapa aprovecha todo el ancho disponible
    del contenedor.

  - La lógica del mapa se mantiene en un componente
    independiente para facilitar su mantenimiento
    y reutilización.

  - La zona de cobertura de despacho queda pendiente
    para una futura implementación.
*/