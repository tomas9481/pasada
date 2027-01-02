import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './supabase'
import { asegurarPerfil, leerNombre } from './sesion'
import Acceso from './Acceso'
import BarraUsuario from './BarraUsuario'
import CargarTiempo from './CargarTiempos'

function App() {
  // undefined = todavía no sabemos si hay sesión; null = no hay; Session = hay
  const [sesion, setSesion] = useState<Session | null | undefined>(undefined)
  const [perfil, setPerfil] = useState<{ id: string; nombre: string } | null>(null)

  // Al abrir la app se pregunta si ya había una sesión (queda guardada en el celular),
  // y después se escucha cada cambio: entrar, salir, etc.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSesion(data.session))
    const { data } = supabase.auth.onAuthStateChange((_evento, nueva) => setSesion(nueva))
    return () => data.subscription.unsubscribe()
  }, [])

  // Con sesión: se completa el perfil si faltaba y se lee el nombre para mostrarlo
  const usuario = sesion?.user
  useEffect(() => {
    if (!usuario) return
    let vigente = true
    asegurarPerfil(usuario)
      .then(() => leerNombre(usuario.id))
      .then((nombre) => {
        if (vigente) setPerfil({ id: usuario.id, nombre })
      })
    return () => {
      vigente = false
    }
  }, [usuario])

  if (sesion === undefined) {
    return <p className="cargando">Cargando...</p>
  }
  if (sesion === null) {
    return <Acceso />
  }
  return (
    <>
      <BarraUsuario nombre={perfil?.id === sesion.user.id ? perfil.nombre : ""} />
      <CargarTiempo />
    </>
  )
}

export default App
