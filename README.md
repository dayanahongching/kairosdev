# KairosDev

Landing de servicios de desarrollo. React 19 en el frontend, backend basado en `node:http`, renderizado inicial con React DOM Server y posterior hidratación. Diseño responsive, menú móvil, selector de conceptos, FAQ y formulario con validación en servidor.

## Ejecutar

Requiere Node.js 24 o superior.

```sh
npm install
npm run build
npm test
npm start
```

Abre http://localhost:3000. `npm run dev` compila e inicia el servidor; vuelve a ejecutarlo al cambiar el código. `PORT` permite cambiar el puerto.

En Node, las consultas se guardan en `data/leads.sqlite`, excluido de Git. No hay un panel público de consultas. En producción, el formulario guarda las solicitudes en D1; **no envía avisos por correo**. La confirmación del formulario indica únicamente que la solicitud quedó registrada. Los ejemplos visuales están marcados como demostraciones, sin atribuirles resultados reales.

## Publicación

Se registró el Site `appgprj_6b2eb0a010908191bf2fe56ed4cd0e4e`, con acceso público y destino Cloudflare. **La versión no está publicada**: este entorno bloqueó la sincronización de Git y las conexiones de la vista previa. La URL prevista no es prueba de despliegue. Conserva este ID al reanudar y publica mediante Sites, sincronizando el código y empaquetando `dist/`.

El Worker adapta el servidor Node mediante `httpServerHandler`, con `nodejs_compat`. La base de datos se declara como `DB` en `.openai/hosting.json`; la migración está en `drizzle/0000_leads.sql`. El build incluye el Worker, sus assets y migraciones.

Alternativa en un servidor Node: ejecuta `npm run build` y `npm start`, configura un volumen persistente para `data/`, HTTPS y la URL canónica definitiva en `src/render.jsx`. En un proveedor con disco efímero, usa una base de datos persistente antes de aceptar consultas.

## SEO

HTML inicial con el contenido completo, un H1 principal, encabezados semánticos, título y descripción, canonical, Open Graph, imagen social, JSON-LD, `/robots.txt`, `/sitemap.xml` y respuestas 404 reales. No se garantiza posicionamiento ni indexación inmediata. Después del despliegue, verifica el dominio en Google Search Console y envía el sitemap. Si cambia el dominio, actualiza `SITE_URL` en `src/render.jsx` y recompila.

## Comprobaciones

`npm test` comprueba el HTML inicial, rutas SEO, privacidad, 404, validación, persistencia mediante un adaptador de prueba, límites de tamaño y frecuencia, y rechazo de orígenes externos. No necesita acceso a la red. La comprobación visual en navegador y la integración real con D1 quedan pendientes hasta que el entorno permita conexiones.

Antes de una campaña pública, confirma los textos de identidad y privacidad, configura un canal de notificaciones y revisa el tratamiento de datos que corresponde a tu negocio.
