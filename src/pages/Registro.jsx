import { useState } from 'react'
import { Link } from 'react-router-dom'

const formularioInicial = {
  nombre: '',
  apellido: '',
  rut: '',
  correo: '',
  telefono: '',
  direccion: '',
  departamento: '',
  comuna: '',
  contrasena: '',
  confirmarContrasena: ''
}

function formatearRut(rut) {
  const rutLimpio = rut
    .toUpperCase()
    .replace(/[^0-9K]/g, '')
    .replace(/K(?=.)/g, '')
    .slice(0, 9)

  if (rutLimpio.length <= 1) {
    return rutLimpio
  }

  const cuerpo = rutLimpio.slice(0, -1)
  const digitoVerificador = rutLimpio.slice(-1)

  const cuerpoFormateado = cuerpo.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    '.'
  )

  return `${cuerpoFormateado}-${digitoVerificador}`
}

function validarRut(rut) {
  const rutLimpio = rut
    .trim()
    .replace(/\./g, '')
    .replace(/-/g, '')
    .toUpperCase()

  if (!/^[1-9][0-9]{0,7}[0-9K]$/.test(rutLimpio)) {
    return false
  }

  const cuerpo = rutLimpio.slice(0, -1)
  const digitoVerificador = rutLimpio.slice(-1)

  let suma = 0
  let multiplicador = 2

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * multiplicador

    multiplicador = multiplicador === 7
      ? 2
      : multiplicador + 1
  }

  const resultado = 11 - (suma % 11)

  let digitoCalculado

  if (resultado === 11) {
    digitoCalculado = '0'
  } else if (resultado === 10) {
    digitoCalculado = 'K'
  } else {
    digitoCalculado = String(resultado)
  }

  return digitoVerificador === digitoCalculado
}

function normalizarRut(rut) {
  const rutLimpio = rut
    .trim()
    .replace(/\./g, '')
    .replace(/-/g, '')
    .toUpperCase()

  return `${rutLimpio.slice(0, -1)}-${rutLimpio.slice(-1)}`
}

function Registro() {
  const [formulario, setFormulario] = useState(formularioInicial)
  const [mensaje, setMensaje] = useState('')
  const [tipoMensaje, setTipoMensaje] = useState('')
  const [registroExitoso, setRegistroExitoso] = useState(false)

  const actualizarCampo = (evento) => {
    const { name, value } = evento.target

    setFormulario((datosActuales) => ({
      ...datosActuales,
      [name]: value
    }))

    setMensaje('')
  }

  const actualizarRut = (evento) => {
    const rutFormateado = formatearRut(evento.target.value)

    setFormulario((datosActuales) => ({
      ...datosActuales,
      rut: rutFormateado
    }))

    setMensaje('')
  }

  const actualizarTelefono = (evento) => {
    const telefono = evento.target.value
      .replace(/[^0-9]/g, '')
      .slice(0, 9)

    if (telefono.length > 0 && !telefono.startsWith('9')) {
      setTipoMensaje('danger')
      setMensaje('El número de teléfono debe comenzar con 9.')
      return
    }

    setFormulario((datosActuales) => ({
      ...datosActuales,
      telefono
    }))

    setMensaje('')
  }

  const manejarRegistro = (evento) => {
    evento.preventDefault()

    const nombre = formulario.nombre.trim()
    const apellido = formulario.apellido.trim()
    const rut = formulario.rut.trim()
    const correo = formulario.correo.trim().toLowerCase()
    const telefono = formulario.telefono.trim()
    const direccion = formulario.direccion.trim()
    const departamento = formulario.departamento.trim()
    const comuna = formulario.comuna.trim()

    if (
      !nombre ||
      !apellido ||
      !rut ||
      !correo ||
      !telefono ||
      !direccion ||
      !comuna ||
      !formulario.contrasena ||
      !formulario.confirmarContrasena
    ) {
      setTipoMensaje('danger')
      setMensaje('Debes completar todos los campos obligatorios.')
      return
    }

    if (!validarRut(rut)) {
      setTipoMensaje('danger')
      setMensaje('El RUT ingresado no es válido. Ingresa un RUT válido.')
      return
    }

    if (!/^9[0-9]{8}$/.test(telefono)) {
      setTipoMensaje('danger')
      setMensaje(
        'El teléfono debe comenzar con 9 y contener exactamente 9 dígitos.'
      )
      return
    }

    if (formulario.contrasena.length < 8) {
      setTipoMensaje('danger')
      setMensaje('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    if (formulario.contrasena !== formulario.confirmarContrasena) {
      setTipoMensaje('danger')
      setMensaje('Las contraseñas no coinciden.')
      return
    }

    try {
      const usuariosGuardados = localStorage.getItem('usuariosFerreteria')
      const usuarios = usuariosGuardados
        ? JSON.parse(usuariosGuardados)
        : []

      if (!Array.isArray(usuarios)) {
        throw new Error('Datos de usuarios no válidos')
      }

      const correoExiste = usuarios.some(
        (usuario) => usuario.correo === correo
      )

      if (correoExiste) {
        setTipoMensaje('danger')
        setMensaje('Ya existe un usuario registrado con ese correo.')
        return
      }

      const rutNormalizado = normalizarRut(rut)

      const rutExiste = usuarios.some(
        (usuario) =>
          typeof usuario.rut === 'string' &&
          normalizarRut(usuario.rut) === rutNormalizado
      )

      if (rutExiste) {
        setTipoMensaje('danger')
        setMensaje('Ya existe un usuario registrado con ese RUT.')
        return
      }

      const nuevoUsuario = {
        id: crypto.randomUUID(),
        nombre,
        apellido,
        rut: rutNormalizado,
        correo,
        telefono: `+56${telefono}`,
        direccion,
        departamento,
        comuna,
        rol: 'cliente'
      }

      localStorage.setItem(
        'usuariosFerreteria',
        JSON.stringify([...usuarios, nuevoUsuario])
      )

      setFormulario({ ...formularioInicial })
      setMensaje('')
      setRegistroExitoso(true)

    } catch {
      setTipoMensaje('danger')
      setMensaje('No fue posible guardar el registro. Intenta nuevamente.')
    }
  }

  if (registroExitoso) {
    return (
      <main className="container py-5">
        <div className="text-center py-5">

          <h2 className="mb-4" role="status">
            Usuario registrado correctamente.
          </h2>

          <Link to="/" className="btn btn-primary">
            Volver al inicio
          </Link>

        </div>
      </main>
    )
  }

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-9 col-lg-7">
          <h2 className="mb-3">Registro de usuario</h2>

          <p className="text-muted">
            Completa tus datos para registrarte en
            Ferretería Los Maestros.
          </p>

          <form
            onSubmit={manejarRegistro}
            className="border rounded bg-white p-4"
          >
            <div className="row g-3">

              <div className="col-12">
                <h5 className="mb-0">Datos personales</h5>
              </div>

              <div className="col-md-6">
                <label htmlFor="nombre" className="form-label">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  className="form-control"
                  value={formulario.nombre}
                  onChange={actualizarCampo}
                  autoComplete="given-name"
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="apellido" className="form-label">
                  Apellido
                </label>
                <input
                  id="apellido"
                  name="apellido"
                  type="text"
                  className="form-control"
                  value={formulario.apellido}
                  onChange={actualizarCampo}
                  autoComplete="family-name"
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor="rut" className="form-label">
                  RUT
                </label>
                <input
                  id="rut"
                  name="rut"
                  type="text"
                  className="form-control"
                  placeholder="12.345.678-5"
                  value={formulario.rut}
                  onChange={actualizarRut}
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={12}
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor="correo" className="form-label">
                  Correo electrónico
                </label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  className="form-control"
                  value={formulario.correo}
                  onChange={actualizarCampo}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor="telefono" className="form-label">
                  Teléfono celular
                </label>

                <div className="input-group">
                  <span className="input-group-text">
                    +56
                  </span>

                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    inputMode="numeric"
                    className="form-control"
                    placeholder="912345678"
                    value={formulario.telefono}
                    onChange={actualizarTelefono}
                    autoComplete="tel-national"
                    maxLength={9}
                    aria-describedby="ayudaTelefono"
                    required
                  />
                </div>

                <div id="ayudaTelefono" className="form-text">
                  Ingresa 9 dígitos comenzando con 9.
                </div>
              </div>

              <div className="col-12">
                <hr />
                <h5 className="mb-0">Datos de domicilio</h5>
              </div>

              <div className="col-12">
                <label htmlFor="direccion" className="form-label">
                  Dirección
                </label>
                <input
                  id="direccion"
                  name="direccion"
                  type="text"
                  className="form-control"
                  placeholder="Calle y número"
                  value={formulario.direccion}
                  onChange={actualizarCampo}
                  autoComplete="address-line1"
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="departamento" className="form-label">
                  Departamento o casa (opcional)
                </label>
                <input
                  id="departamento"
                  name="departamento"
                  type="text"
                  className="form-control"
                  placeholder="Ej: Departamento 302"
                  value={formulario.departamento}
                  onChange={actualizarCampo}
                  autoComplete="address-line2"
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="comuna" className="form-label">
                  Comuna
                </label>
                <input
                  id="comuna"
                  name="comuna"
                  type="text"
                  className="form-control"
                  value={formulario.comuna}
                  onChange={actualizarCampo}
                  autoComplete="address-level3"
                  required
                />
              </div>

              <div className="col-12">
                <hr />
                <h5 className="mb-0">Datos de acceso</h5>
              </div>

              <div className="col-md-6">
                <label htmlFor="contrasena" className="form-label">
                  Contraseña
                </label>
                <input
                  id="contrasena"
                  name="contrasena"
                  type="password"
                  className="form-control"
                  value={formulario.contrasena}
                  onChange={actualizarCampo}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <div className="form-text">
                  Mínimo 8 caracteres.
                </div>
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="confirmarContrasena"
                  className="form-label"
                >
                  Confirmar contraseña
                </label>
                <input
                  id="confirmarContrasena"
                  name="confirmarContrasena"
                  type="password"
                  className="form-control"
                  value={formulario.confirmarContrasena}
                  onChange={actualizarCampo}
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>

            {mensaje && (
              <div
                className={`alert alert-${tipoMensaje} mt-4`}
                role="alert"
              >
                {mensaje}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary mt-4"
            >
              Registrarse
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default Registro

/*
 * Registro.jsx - Formulario de registro de usuarios.
 *
 * Permite ingresar nombre, apellido, RUT, correo,
 * teléfono, dirección, departamento o casa, comuna
 * y una contraseña con confirmación.
 *
 * Organiza el formulario en tres secciones:
 * datos personales, datos de domicilio y datos de acceso.
 *
 * Utiliza useState para administrar los campos del formulario,
 * mostrar mensajes de validación y controlar el estado del registro.
 *
 * Formatea automáticamente el RUT mientras el usuario escribe,
 * incorporando los puntos y el guion correspondiente.
 *
 * Restringe el RUT a caracteres numéricos y permite la letra K
 * como dígito verificador, convirtiéndola a mayúscula.
 *
 * Valida el RUT chileno mediante el algoritmo Módulo 11,
 * comprobando que su dígito verificador sea correcto.
 *
 * Normaliza el RUT antes de almacenarlo.
 *
 * Restringe el teléfono a nueve caracteres numéricos,
 * comenzando obligatoriamente con el número 9.
 *
 * Presenta el prefijo +56 como un elemento fijo
 * y lo incorpora al teléfono al momento de almacenarlo.
 *
 * Comprueba que los campos obligatorios estén completos,
 * que la contraseña tenga al menos 8 caracteres y que
 * ambas contraseñas coincidan.
 *
 * El campo departamento o casa es opcional.
 *
 * Evita registrar dos usuarios con el mismo correo
 * electrónico o con el mismo RUT.
 *
 * Almacena un perfil de usuario de demostración en localStorage,
 * incluyendo los datos de domicilio, sin guardar la contraseña.
 *
 * Cuando el registro es exitoso, reemplaza el formulario
 * por una pantalla de confirmación mediante renderización condicional.
 *
 * Utiliza Link de React Router DOM para regresar a la página
 * principal sin recargar la aplicación.
 *
 * Utiliza Bootstrap para mantener un diseño responsive.
 *
 * El registro es una simulación frontend. No crea cuentas seguras
 * ni permite autenticación real. Estas funciones necesitarán
 * implementarse en el backend.
 */