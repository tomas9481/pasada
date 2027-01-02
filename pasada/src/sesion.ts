import type { User } from '@supabase/supabase-js'
import { supabase } from './supabase'
import { traducirError } from './mensajesError'

// Las funciones que escriben devuelven el mensaje de error (ya en español)
// o null si salió bien. Así la pantalla solo tiene que mostrar el texto.

// Crea la fila de perfiles si todavía no existe. El nombre viaja guardado en la cuenta
// (user_metadata), así, si algo falló después de registrarse, se completa al entrar.
export async function asegurarPerfil(user: User): Promise<void> {
  // Si el perfil ya existe no hay nada que hacer (así no se intenta crear dos veces)
  if ((await leerNombre(user.id)) !== "") return

  const nombre = String(user.user_metadata?.nombre ?? "").trim()
  if (nombre === "") {
    console.error("asegurarPerfil: la cuenta no tiene nombre guardado", user.user_metadata)
    return
  }
  const { error } = await supabase.from("perfiles").insert({ id: user.id, nombre })
  // 23505 = "ya existe": es lo normal cuando el perfil ya estaba creado, no es un problema
  if (error && error.code !== "23505") {
    console.error("asegurarPerfil: no se pudo crear el perfil", error)
  }
}

export async function leerNombre(userId: string): Promise<string> {
  const { data } = await supabase
    .from("perfiles")
    .select("nombre")
    .eq("id", userId)
    .maybeSingle()
  return data?.nombre ?? ""
}

export async function registrar(
  nombre: string,
  email: string,
  contrasena: string,
): Promise<string | null> {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password: contrasena,
    options: { data: { nombre: nombre.trim() } },
  })
  if (error) return traducirError(error.message)
  // Sin sesión = Supabase está pidiendo confirmar el email (está desactivado en desarrollo)
  if (!data.session || !data.user) {
    return "Te mandamos un email para confirmar la cuenta. Abrilo y después iniciá sesión."
  }
  await asegurarPerfil(data.user)
  return null
}

export async function entrar(email: string, contrasena: string): Promise<string | null> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: contrasena,
  })
  if (error) return traducirError(error.message)
  await asegurarPerfil(data.user)
  return null
}

export async function salir(): Promise<void> {
  await supabase.auth.signOut()
}
