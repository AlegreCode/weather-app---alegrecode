# Diario de Desarrollo (DEV_LOG.md)

Fecha: 2026-06-29

Hito: Implementaci√≥n y Optimizaci√≥n de Fondo 3D Inmersivo (Weather Background).

Contexto y Problema: Necesidad de a√±adir una experiencia 3D inmersiva reactiva al clima y la hora del d√≠a, resolviendo al mismo tiempo problemas de rendimiento en entornos WebGL limitados (ca√≠das de FPS) y crashes por p√©rdida de contexto en React Three Fiber.

Soluciones Implementadas:
- **Detecci√≥n unificada de d√≠a/noche**: Extracci√≥n del estado del clima usando el sufijo de icono (`d` / `n`) devuelto por OpenWeather API, transmiti√©ndolo a trav√©s del componente `<WeatherBackground3D>`.
- **Iluminaci√≥n din√°mica y niebla**: Adaptaci√≥n reactiva de intensidad/color para luces ambientales y direccionales, junto con una niebla `<fogExp2>` configurada espec√≠ficamente para cada tipo de clima (despejado, nublado, tormenta, nieve, neblina).
- **Integraci√≥n de astros**: Renderizado de un sol brillante durante el d√≠a y de una luna 3D con brillo emisivo junto con estrellas (`<Stars>`) en horas nocturnas.
- **Nubes estilizadas low-poly**: Creaci√≥n de nubes 3D usando grupos de esferas geom√©tricas animadas con un movimiento de flotaci√≥n vertical y desplazamiento horizontal que envuelve la pantalla.
- **Controlador de rayos independiente del framerate**: Flasheos de rel√°mpagos controlados en un bucle delta (`useFrame`) que modifican directamente la intensidad del componente sin actualizar estados de React, logrando un rendimiento √≥ptimo.
- **Calibraci√≥n del sistema de part√≠culas**: Ajuste y optimizaci√≥n del conteo de part√≠culas de lluvia (con inclinaci√≥n por viento) y nieve para garantizar suavidad en cualquier hardware de renderizado.

Decisiones T√©cnicas (Trade-offs):
- **Reemplazo del shader de nubes volum√©tricas de Drei**: La etiqueta `<Cloud>` por defecto en Drei dibuja nubes a partir de texturas y shaders de ruido pesados que provocan atascos en la CPU y p√©rdida de contexto WebGL en renderizado por software. El uso de esferas intersecadas y ligeras reduce el coste geom√©trico dr√°sticamente y aporta un look cartoon/3D premium ideal para la interfaz.
- **Eliminaci√≥n del re-montado del `<Canvas>`**: La presencia de una directiva `key` reactiva destru√≠a y creaba el contexto WebGL de Three.js en cada transici√≥n clim√°tica importante, siendo esta una de las causas principales de crash (WebGL Context Lost). En su lugar, se configur√≥ a React Three Fiber para actualizar las luces, niebla y componentes din√°micamente de forma puramente reactiva sin reinstanciar el lienzo.

---

Fecha: 2026-06-29

Hito: Mejora de Contraste en Interfaz (UI) y Fondo 3D.

Contexto y Problema: El texto blanco sobre los paneles de estilo glassmorphism (blanco transl√∫cido) presentaba un contraste muy pobre cuando el fondo 3D mostraba condiciones clim√°ticas claras (como nubes de d√≠a o cielos despejados), dificultando severamente la legibilidad.

Soluciones Implementadas:
- **Oscurecimiento del Fondo 3D**: Ajuste de colores (`fogColor`, `cloudColor`) para condiciones de cielo despejado y nubes diurnas hacia tonos de azul m√°s profundos y colores m√°s apagados en `WeatherBackground3D.jsx`.
- **Vidrio Oscuro (Dark Glassmorphism)**: Se cambi√≥ el color de fondo de todos los paneles (contenedor principal, tarjetas de clima, pron√≥sticos, formulario de b√∫squeda) de un vidrio blanco (`bg-white/10`) a un vidrio oscuro (`bg-black/20` a `bg-black/30`) para garantizar un buen contraste constante.
- **Mejora de Sombras y Blur**: Se increment√≥ el `backdrop-blur` en componentes clave y se ajustaron los estilos del scrollbar (`index.css`) para que coincidan con la nueva est√©tica.
- **Ajuste de Gradientes de Respaldo**: Los gradientes CSS de fondo en `App.jsx` se oscurecieron para complementar los ajustes 3D y asegurar legibilidad.

Decisiones T√©cnicas (Trade-offs):
- En lugar de cambiar el color del texto din√°micamente seg√∫n el clima, se opt√≥ por oscurecer los fondos y los paneles de la interfaz para mantener una est√©tica unificada (texto blanco en todas partes) y evitar c√°lculos complejos o destellos no deseados durante las transiciones.

---

Fecha: 2026-06-30

Hito: RediseÒo de la Tarjeta Principal de Clima a Estilo Widget.

Contexto y Problema: La tarjeta principal de clima usaba un estilo glassmorphism transl˙cido que presentaba problemas de contraste dependiendo del fondo 3D activo. Adem·s, se buscaba modernizar el diseÒo siguiendo referencias visuales de widgets limpios con fondos gradientes sÛlidos y pronÛstico integrado.

Soluciones Implementadas:
- **Gradientes Din·micos**: CreaciÛn de la utilidad weatherGradients.js para asignar un fondo de gradiente lineal sÛlido a la tarjeta principal dependiendo del estado del clima (soleado, lluvioso, nieve, etc.) y si es de dÌa o de noche.
- **PartÌculas CSS**: ImplementaciÛn del componente WeatherCardParticles.jsx que aÒade animaciones CSS sutiles de lluvia, nieve o neblina dentro de los lÌmites de la tarjeta principal (overlay sin interferir en clics).
- **Reloj Local**: Nueva utilidad getLocalTime.js que usa el timezone devuelto por la API de OpenWeather para mostrar la hora y fecha local de la ciudad buscada.
- **Mini Tira de PronÛstico**: CreaciÛn del componente MiniDailyStrip.jsx que muestra un resumen muy limpio de 5 dÌas directamente dentro de la tarjeta principal usando Ìconos reducidos.
- **RediseÒo del Layout (WeatherResult)**: La temperatura principal ahora destaca a la izquierda en tamaÒo extra-grande. Se muestra la mÌnima y m·xima del dÌa de manera prominente, y los detalles adicionales (Feels Like, etc.) han sido estilizados con bordes redondeados y fondos integrados (white/10).
- **TipografÌa**: ImportaciÛn de la fuente "Outfit" desde Google Fonts para darle un toque m·s limpio y curvo al texto de la aplicaciÛn.

Decisiones TÈcnicas (Trade-offs):
- Se mantuvo el fondo 3D global detr·s de las tarjetas, logrando una combinaciÛn interesante entre un fondo inmersivo y una tarjeta principal sÛlida que garantiza el 100% de legibilidad en cualquier situaciÛn clim·tica.
- Se ha optado por implementar las partÌculas (lluvia, nieve) de la tarjeta mediante CSS puro (::before y ox-shadow) en lugar de aÒadir m·s WebGL al DOM, asegurando 0 impacto en el rendimiento.
