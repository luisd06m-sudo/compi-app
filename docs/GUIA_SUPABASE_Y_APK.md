# Guía de activación: Compi! APK + Cuentas Privadas (Supabase E2EE)

Esta guía explica en 3 pasos cómo **descargar tu APK compilado** y cómo activar el backend gratuito de **Supabase** para que cada usuario tenga su propia cuenta con correo electrónico, cifrado de extremo a extremo (`AES-256-GCM`) y Modo Dúo privado.

---

## 1. Compilar y descargar tu APK Android en GitHub Actions

Por seguridad de permisos de GitHub, el archivo de workflow está listo en [`docs/github-actions-build-apk.yml`](github-actions-build-apk.yml). Para activarlo una sola vez:

1. En GitHub abre tu repositorio → pestaña **Actions** → **set up a workflow yourself** (o crea el archivo `.github/workflows/build-apk.yml`).
2. Copia y pega el contenido completo de [`docs/github-actions-build-apk.yml`](github-actions-build-apk.yml) y pulsa **Commit changes**.
3. En ~2 minutos terminará el workflow **Build Compi! Android APK** (y a partir de ahí se ejecutará automáticamente en cada `push` a `main`).
4. Entra a la ejecución completada, baja a **Artifacts** y descarga **Compi-Android-APK**.
5. Descomprime el `.zip`, pasa `Compi-debug.apk` a tu celular Android y ábrelo para instalar (acepta *"Instalar apps desconocidas"* si Android lo solicita).

*(También puedes compilarlo localmente en tu PC con Android Studio o ejecutando `bash scripts/sync-android-assets.sh && cd android && gradle assembleDebug`.)*

---

## 2. Activar cuentas con correo y nube cifrada (Supabase gratis — 3 minutos)

1. Crea una cuenta gratuita en [supabase.com](https://supabase.com) y pulsa **New Project** (ej. nombre `compi-app`, región cercana).
2. En el menú izquierdo entra a **SQL Editor → New Query**, copia y pega todo el archivo [`supabase/schema.sql`](../supabase/schema.sql) y pulsa **Run**.
   - Esto crea las tablas `user_vaults`, `duo_rooms` y `duo_members` con **Row Level Security (RLS)** y **Realtime** activados.
   - Tus datos financieros se cifran en tu dispositivo con **AES-256-GCM** antes de enviarse; ni siquiera el servidor puede leer tus saldos o movimientos.
3. En **Authentication → Providers**, confirma que **Email** esté activado (viene activo por defecto).
4. En **Project Settings → API**, copia estos dos valores:
   - **Project URL** (`https://xxxxx.supabase.co`)
   - **anon public key**

### Cómo conectar Supabase a Compi!

Tienes dos opciones (puedes usar cualquiera o ambas):

- **Opción A (Inmediata dentro de la app):** Abre Compi! → **Ajustes (⚙️)** → **Servidor privado (Supabase)** → pega tu **Project URL** y **anon public key** → **Guardar servidor**.
- **Opción B (Integrado automáticamente en cada APK):**
  1. En GitHub ve a **Settings → Secrets and variables → Actions → New repository secret**.
  2. Crea `SUPABASE_URL` con tu Project URL.
  3. Crea `SUPABASE_ANON_KEY` con tu anon public key.
  4. Ve a **Actions → Build Compi! Android APK → Run workflow**. El nuevo APK ya traerá tu servidor integrado para todos los usuarios.

---

## 3. (Opcional) Firmar un APK Release para distribución o Google Play

Cuando quieras publicar en Google Play o distribuir una versión firmada de producción:

1. Genera tu llave privada (guárdala en un lugar seguro; nunca la subas al repositorio):
   ```bash
   keytool -genkey -v -keystore compi-release.keystore -alias compi -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Convierte el keystore a Base64 (`base64 -w 0 compi-release.keystore`) y agrega estos 4 Secrets en GitHub Actions:
   - `COMPI_KEYSTORE_BASE64`
   - `COMPI_KEYSTORE_PASSWORD`
   - `COMPI_KEY_ALIAS` (`compi`)
   - `COMPI_KEY_PASSWORD`
3. Al ejecutar el workflow, además del debug APK se generará el artifact firmado **Compi-Android-Release-APK**.

---

## Resumen de seguridad y segundo plano incluidos

- **Cifrado local y en la nube:** `AES-256-GCM` + `PBKDF2-SHA256` (210,000 iteraciones) con llave de dispositivo guardada en **Android Keystore (`EncryptedSharedPreferences`)**.
- **Bloqueo de pantalla:** PIN de 4 a 6 dígitos (almacenado solo como hash PBKDF2 con sal + enfriamiento progresivo ante intentos fallidos) y **desbloqueo biométrico nativo (huella / rostro)**.
- **Dúo privado E2EE:** Código criptográfico de 12 caracteres (`CP-XXXX-XXXX-XXXX`), búsqueda en servidor mediante `SHA-256` y contenido cifrado extremo a extremo.
- **Segundo plano real en Android (`WorkManager`):** recordatorios de quincena/inicio de mes, fechas de corte y vencimiento de deudas (2 días antes y el mismo día), recordatorio diario de racha/gastos, alertas instantáneas al 80% / 100% del presupuesto y sincronización automática en segundo plano (nube y Dúo) incluso al reiniciar el teléfono.
