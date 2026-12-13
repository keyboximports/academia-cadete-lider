# Academia Cadete Líder

Sitio web de una academia de preparación física y académica para postulantes a la Policía Nacional
del Perú (PNP) en Trujillo, La Libertad. Estética de afiche de reclutamiento: verde azulino, arena y
grafito, con Bebas Neue e Inter.

> Academia privada. No pertenece ni representa a la PNP.

## Capturas

![Inicio](docs/inicio.png)

| Programas                        | Registro                       |
| -------------------------------- | ------------------------------ |
| ![Programas](docs/programas.png) | ![Registro](docs/registro.png) |

| Panel de usuario         | Móvil                                                    |
| ------------------------ | -------------------------------------------------------- |
| ![Panel](docs/panel.png) | <img src="docs/movil.png" alt="Vista móvil" width="240"> |

## Stack

React 19, Vite, TypeScript, Tailwind CSS 3, React Router, React Hook Form, Zod, Supabase Auth,
ESLint y Prettier.

## Instalación

Requiere Node.js 20.19 o superior (recomendado: 24).

```bash
npm install
npm run dev
```

La app queda en `http://localhost:5173`.

| Comando           | Qué hace                        |
| ----------------- | ------------------------------- |
| `npm run dev`     | Servidor de desarrollo          |
| `npm run build`   | Verifica tipos y genera `dist/` |
| `npm run preview` | Sirve el build localmente       |
| `npm run lint`    | ESLint                          |
| `npm run format`  | Prettier                        |

## Variables de entorno

Copia `.env.example` como `.env.local`. Todas son opcionales.

| Variable                 | Uso                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `VITE_SUPABASE_URL`      | URL del proyecto de Supabase                                                            |
| `VITE_SUPABASE_ANON_KEY` | Clave pública `publishable` (o la antigua `anon`). **Nunca** `secret` ni `service_role` |
| `VITE_WHATSAPP_NUMBER`   | Número con código de país, solo dígitos                                                 |

Las variables `VITE_*` quedan visibles en el navegador: no guardes secretos en ellas.

### Modo demostración

Sin las dos variables de Supabase, el registro y el login funcionan con `localStorage` para poder
probar la app. **No es autenticación segura** y la app lo avisa en pantalla. El formulario de
contacto no envía nada a un servidor: ofrece continuar por WhatsApp si hay número configurado.

### Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. Ejecuta `supabase/schema.sql` en el editor SQL (tabla de mensajes con seguridad por filas).
3. En **Authentication > URL Configuration**, define la URL del sitio y agrega
   `https://tu-dominio/panel/perfil` y `https://tu-dominio/nueva-contrasena` (y las mismas rutas
   en `http://localhost:5173`) a las redirecciones.
4. Completa las variables de entorno y reinicia el servidor.

## Recuperación de contraseña y spam

- **Contraseña olvidada:** `/recuperar` envía el enlace y `/nueva-contrasena` guarda la nueva. En modo
  demostración no hay correos: se muestra un enlace de prueba.
- **Spam:** los formularios tienen un campo trampa y rechazan envíos instantáneos; el de contacto
  espera 60 segundos entre envíos. El límite que no se puede saltar está en `supabase/schema.sql`
  (vuelve a ejecutarlo si ya lo habías hecho).

## Antes de publicar

- [ ] Completar dirección, correo, redes, razón social y RUC en `src/lib/site.ts`.
- [ ] Reemplazar **cifras, testimonios y precios de ejemplo** en `src/lib/content.ts` y luego poner
      `resultsAreSample = false`. Publica solo testimonios reales y autorizados.
- [ ] Ajustar el texto "Precios referenciales de ejemplo" en `src/components/sections/Pricing.tsx`.
- [ ] Cambiar las ilustraciones de `src/assets/` por fotos propias.
- [ ] Revisar `src/pages/LegalPage.tsx` con un asesor legal.
- [ ] Activar CAPTCHA en Supabase Auth si aparecen registros falsos (requiere integrar el widget).

**Foto o video en el hero:** en `src/components/sections/Hero.tsx` cambia la imagen, o usa
`<video autoPlay muted loop playsInline poster={hero}>` con las mismas clases.

El panel (**Mi progreso** y **Mis clases**) muestra datos de ejemplo; para datos reales hay que crear
las tablas correspondientes en Supabase.

## Despliegue

- **Vercel:** importa el repositorio y agrega las variables de entorno (`vercel.json` incluido).
- **Netlify:** importa el repositorio y agrega las variables (`netlify.toml` incluido).

## Estructura

```
src/
├── assets/       Ilustraciones SVG
├── components/   UI reutilizable y secciones de la portada
├── hooks/        useAuth, useReveal
├── layouts/      Sitio, autenticación y panel
├── lib/          Contenido, configuración, validaciones y autenticación
├── pages/        Vistas por ruta
└── types/        Tipos compartidos
```

## Subir a GitHub

Crea un repositorio vacío en GitHub y ejecuta:

```bash
git remote add origin https://github.com/TU_USUARIO/academia-cadete-lider.git
git push -u origin main
```
