# NexusPrompt Studio 🚀

Este es un proyecto [Next.js](https://nextjs.org) inicializado con [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Comenzando

Primero, ejecuta el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
# o
bun dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

Puedes empezar a editar la página modificando `app/page.tsx`. La página se actualiza automáticamente a medida que editas el archivo.

Este proyecto utiliza [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) para optimizar y cargar automáticamente [Geist](https://vercel.com/font), una nueva familia de fuentes para Vercel.

## Despliegue 🚢

Dado que Docker no está disponible en tu entorno, utilizamos la característica **Standalone Build** de Next.js para un despliegue eficiente.


### Despliegue Manual (Standalone)

Hemos creado un script automático para solucionar el problema de recursos faltantes (CSS/JS) en el modo standalone.

1. Construir la aplicación:
```bash
npm run build
```

2. Ejecutar el script de despliegue:
```bash
.\deploy_manual.bat
```

Este script copiará automáticamente las carpetas `public` y `.next/static` necesarias y lanzará el servidor en el puerto 3000.

### Docker (Opcional)

Si instalas Docker Desktop más adelante:

1. Construir la imagen:
```bash
docker build -t nexus-prompt-studio .
```

2. Ejecutar el contenedor:
```bash
docker run -p 3000:3000 nexus-prompt-studio
```

## Tecnologías Utilizadas 🛠️
- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS + Shadcn/UI
- **Estado**: Zustand + LocalStorage
- **Iconos**: Lucide React

## Aprende Más

Para aprender más sobre Next.js, echa un vistazo a los siguientes recursos:

- [Documentación de Next.js](https://nextjs.org/docs) - aprende sobre las características y API de Next.js.
- [Aprende Next.js](https://nextjs.org/learn) - un tutorial interactivo de Next.js.

Puedes revisar [el repositorio de GitHub de Next.js](https://github.com/vercel/next.js) - ¡tu feedback y contribuciones son bienvenidos!

## Despliegue en Vercel

La forma más fácil de desplegar tu aplicación Next.js es usar la [Plataforma Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) de los creadores de Next.js.

Revisa nuestra [documentación de despliegue de Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para más detalles.

---

### Guía Detallada Paso a Paso
Para una guía específica de este proyecto, consulta el archivo [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md) incluido en este repositorio.

