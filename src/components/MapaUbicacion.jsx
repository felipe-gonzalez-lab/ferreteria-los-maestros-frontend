import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const iconoMarcador = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

function MapaUbicacion() {
  const ubicacion = [-29.9090, -71.2510]

  return (
    <MapContainer
      center={ubicacion}
      zoom={16}
      scrollWheelZoom={false}
      style={{
        height: '350px',
        width: '100%',
        borderRadius: '8px'
      }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker
        position={ubicacion}
        icon={iconoMarcador}
      >
        <Popup>
          <strong>Ferretería Los Maestros</strong>
          <br />
          Avenida Balmaceda 1250
          <br />
          La Serena, Región de Coquimbo
        </Popup>
      </Marker>
    </MapContainer>
  )
}

export default MapaUbicacion

/*
 * MapaUbicacion.jsx
 *
 * Componente reutilizable que muestra la ubicación
 * de Ferretería Los Maestros mediante Leaflet.
 *
 * Utiliza OpenStreetMap como proveedor cartográfico.
 *
 * Permite desplazar el mapa y modificar el zoom.
 *
 * Incluye un marcador con información de la ferretería.
 *
 * El ancho del mapa se adapta al contenedor.
 *
 * Se desactiva el zoom mediante la rueda del ratón
 * para facilitar el desplazamiento por la página.
 *
 * No requiere una clave de API ni un microservicio.
 */