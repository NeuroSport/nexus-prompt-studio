# Despliegue en Vercel 🚀

Esta guía te ayudará a poner tu aplicación **NexusPrompt Studio** en internet utilizando Vercel, la plataforma recomendada para Next.js.

## Prerrequisitos

1.  Una cuenta en [GitHub](https://github.com/).
2.  Una cuenta en [Vercel](https://vercel.com/) (puedes entrar con tu cuenta de GitHub).
3.  Tener `git` instalado en tu ordenador.

## Paso 1: Preparar el Repositorio (Git)

Si no lo has hecho ya, necesitas guardar tu código en GitHub.

1.  **Inicializar Git** (en tu terminal, dentro de la carpeta del proyecto):
    ```bash
    git init
    git add .
    git commit -m "Primer commit: NexusPrompt Studio listo"
    ```

2.  **Crear un Repositorio en GitHub**:
    - Ve a [GitHub: Nuevo Repositorio](https://github.com/new).
    - Nombre del repositorio: `nexus-prompt-studio` (o lo que prefieras).
    - Déjalo en **Público** o **Privado**.
    - **NO** marques "Initialize with README", .gitignore o license (ya los tenemos).
    - Pulsa "Create repository".

3.  **Subir el código**:
    Copia los comandos que te da GitHub bajo el título *"...or push an existing repository from the command line"*:
    ```bash
    git remote add origin https://github.com/TU_USUARIO/nexus-prompt-studio.git
    git branch -M main
    git push -u origin main
    ```

## Paso 2: Desplegar en Vercel

1.  Ve a tu [Panel de Vercel](https://vercel.com/dashboard).
2.  Pulsa el botón **"Add New..."** -> **"Project"**.
3.  En "Import Git Repository", verás tu nuevo repositorio `nexus-prompt-studio`. Pulsa **"Import"**.
4.  **Configuración del Proyecto**:
    - **Framework Preset**: Next.js (se detectará automáticamente).
    - **Root Directory**: `./` (déjalo como está).
    - **Build Command**: `npm run build` (déjalo como está o vacío, Vercel sabe qué hacer).
    - **Output Directory**: `.next` (déjalo como está).
    - **Environment Variables**: Si usas claves API (OpenAI, etc.), añádelas aquí. Por ahora, si no tienes, no hace falta.
5.  Pulsa **"Deploy"**.

## Paso 3: ¡Listo!

Vercel construirá tu aplicación (tardará 1-2 minutos). Cuando termine, te dará una URL (ej: `nexus-prompt-studio.vercel.app`) donde podrás ver tu aplicación funcionando en vivo.

---

### Solución de Problemas Comunes

- **Error de Build**: Si el despliegue falla, revisa los "Logs" en Vercel. A veces es por un error de TypeScript estricto.
- **Entorno de Producción**: Recuerda que en Vercel tu app corre en entorno `production`. Asegúrate de que tus variables de entorno estén configuradas en la sección "Settings" -> "Environment Variables" de tu proyecto en Vercel.
