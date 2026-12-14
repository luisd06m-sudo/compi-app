# Cómo activar "Continuar con Google" en Compi!

La app Compi! (tanto en Android APK como en la web) ya viene lista con inicio de sesión de 1 toque usando la cuenta de Google que el usuario tiene en su dispositivo.

Solo necesitas activar el proveedor de Google una sola vez en tu proyecto gratuito de Supabase:

## Paso 1: Crear las credenciales de Google (gratis)
1. Entra a [Google Cloud Console](https://console.cloud.google.com/apis/credentials) e inicia sesión con tu cuenta de Google.
2. Crea un proyecto nuevo (por ejemplo `Compi App`) o selecciona uno existente.
3. En el menú izquierdo entra a **Google Auth Platform** (o **Pantalla de consentimiento de OAuth**):
   - Elige tipo **Externo** (**External**).
   - Pon como nombre de la app **Compi!** y tu correo de soporte.
   - Guarda los cambios.
4. Ahora entra a **Clientes** → **Crear cliente** (**Create OAuth client ID**):
   - Tipo de aplicación: **Aplicación web** (**Web application**).
   - Nombre: `Compi Supabase`.
   - En **URI de redireccionamiento autorizados** (**Authorized redirect URIs**), agrega la URL de callback de tu proyecto de Supabase (la ves en el Paso 2):
     ```text
     https://<TU-PROYECTO>.supabase.co/auth/v1/callback
     ```
   - Haz clic en **Crear** y copia el **ID de cliente** (`Client ID`) y el **Secreto de cliente** (`Client Secret`).

## Paso 2: Activar Google en Supabase
1. Entra a tu proyecto en [Supabase](https://supabase.com/dashboard).
2. Ve a **Authentication** → **Sign In / Providers** → **Google**.
3. Activa el interruptor **Enable Sign in with Google**.
4. Pega el **Client ID** y el **Client Secret** del Paso 1 y haz clic en **Save**.
   *(Desde esa misma pantalla puedes copiar la **Callback URL** exacta para el Paso 1.)*

## Paso 3: Permitir el regreso a la app Android y a la Web
1. En Supabase, ve a **Authentication** → **URL Configuration** → **Redirect URLs**.
2. Agrega estas dos direcciones (haz clic en **Add URL** para cada una):
   - Para la app Android (APK):
     ```text
     com.compi.app://auth-callback
     ```
   - Para la versión web:
     ```text
     https://luisd06m-sudo.github.io/compi-app/
     ```
3. Guarda los cambios.

¡Listo! Cuando cualquier usuario toque **Continuar con Google** en Compi!, se abrirá la ventana oficial de Google con los correos ya registrados en su teléfono, elegirá su cuenta con un toque y volverá automáticamente a Compi! con su respaldo privado cifrado activo.
