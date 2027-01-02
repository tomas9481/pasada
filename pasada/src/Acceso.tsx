import { useState, type FormEvent } from 'react'
import Opciones from './Opciones'
import { registrar, entrar } from './sesion'
import { errorNombre, errorEmail, errorContrasena } from './validacion'
import './CargarTiempos.css' // se reutilizan los campos, el corcho y el botón de la otra pantalla
import './Acceso.css'

type Modo = "Iniciar sesión" | "Crear cuenta"
const MODOS: Modo[] = ["Iniciar sesión", "Crear cuenta"]

// Una sola pantalla con dos modos. Si el acceso sale bien, App se entera sola
// (escucha los cambios de sesión), así que acá no hay nada más que hacer.
function Acceso() {
  const [modo, setModo] = useState<Modo>("Iniciar sesión")
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  const creando = modo === "Crear cuenta"

  function cambiarModo(nuevo: Modo) {
    setModo(nuevo)
    setError(null)
  }

  async function enviar(e: FormEvent) {
    e.preventDefault() // el formulario no recarga la página
    const problema =
      (creando ? errorNombre(nombre) : null) ?? errorEmail(email) ?? errorContrasena(contrasena)
    if (problema) {
      setError(problema)
      return
    }
    setError(null)
    setEnviando(true)
    const falla = creando
      ? await registrar(nombre, email, contrasena)
      : await entrar(email, contrasena)
    setEnviando(false)
    if (falla) setError(falla)
  }

  return (
    <main className="pantalla">
      <header className="encabezado">
        <h1>Pasada</h1>
        <p>Tus tiempos de entrenamiento, en un solo lugar.</p>
      </header>
      <div className="corcho" aria-hidden="true" />

      <Opciones titulo="Acceso" clase="contexto" opciones={MODOS} elegida={modo} alElegir={cambiarModo} />

      <form className="acceso" onSubmit={enviar} noValidate>
        {creando ? (
          <div className="campo">
            <label className="etiqueta" htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              type="text"
              autoComplete="name"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
        ) : null}
        <div className="campo">
          <label className="etiqueta" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="campo">
          <label className="etiqueta" htmlFor="contrasena">Contraseña</label>
          <input
            id="contrasena"
            type="password"
            autoComplete={creando ? "new-password" : "current-password"}
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
          />
          {creando ? <p className="ayuda">Mínimo 6 caracteres.</p> : null}
        </div>

        <p className="aviso" role="alert">{error}</p>

        <button type="submit" className="guardar" disabled={enviando}>
          {enviando ? "Un momento..." : creando ? "Crear cuenta" : "Entrar"}
        </button>
      </form>
    </main>
  )
}

export default Acceso
