# Diario de Desarrollo (DEV_LOG.md)

Fecha: 2026-06-29

Hito: Implementación y Optimización de Fondo 3D Inmersivo (Weather Background).

Contexto y Problema: Necesidad de añadir una experiencia 3D inmersiva reactiva al clima y la hora del día, resolviendo al mismo tiempo problemas de rendimiento en entornos WebGL limitados (caídas de FPS) y crashes por pérdida de contexto en React Three Fiber.

Soluciones Implementadas:
- **Detección unificada de día/noche**: Extracción del estado del clima usando el sufijo de icono (`d` / `n`) devuelto por OpenWeather API, transmitiéndolo a través del componente `<WeatherBackground3D>`.
- **Iluminación dinámica y niebla**: Adaptación reactiva de intensidad/color para luces ambientales y direccionales, junto con una niebla `<fogExp2>` configurada específicamente para cada tipo de clima (despejado, nublado, tormenta, nieve, neblina).
- **Integración de astros**: Renderizado de un sol brillante durante el día y de una luna 3D con brillo emisivo junto con estrellas (`<Stars>`) en horas nocturnas.
- **Nubes estilizadas low-poly**: Creación de nubes 3D usando grupos de esferas geométricas animadas con un movimiento de flotación vertical y desplazamiento horizontal que envuelve la pantalla.
- **Controlador de rayos independiente del framerate**: Flasheos de relámpagos controlados en un bucle delta (`useFrame`) que modifican directamente la intensidad del componente sin actualizar estados de React, logrando un rendimiento óptimo.
- **Calibración del sistema de partículas**: Ajuste y optimización del conteo de partículas de lluvia (con inclinación por viento) y nieve para garantizar suavidad en cualquier hardware de renderizado.

Decisiones Técnicas (Trade-offs):
- **Reemplazo del shader de nubes volumétricas de Drei**: La etiqueta `<Cloud>` por defecto en Drei dibuja nubes a partir de texturas y shaders de ruido pesados que provocan atascos en la CPU y pérdida de contexto WebGL en renderizado por software. El uso de esferas intersecadas y ligeras reduce el coste geométrico drásticamente y aporta un look cartoon/3D premium ideal para la interfaz.
- **Eliminación del re-montado del `<Canvas>`**: La presencia de una directiva `key` reactiva destruía y creaba el contexto WebGL de Three.js en cada transición climática importante, siendo esta una de las causas principales de crash (WebGL Context Lost). En su lugar, se configuró a React Three Fiber para actualizar las luces, niebla y componentes dinámicamente de forma puramente reactiva sin reinstanciar el lienzo.

---

Fecha: 2026-06-29

Hito: Mejora de Contraste en Interfaz (UI) y Fondo 3D.

Contexto y Problema: El texto blanco sobre los paneles de estilo glassmorphism (blanco translúcido) presentaba un contraste muy pobre cuando el fondo 3D mostraba condiciones climáticas claras (como nubes de día o cielos despejados), dificultando severamente la legibilidad.

Soluciones Implementadas:
- **Oscurecimiento del Fondo 3D**: Ajuste de colores (`fogColor`, `cloudColor`) para condiciones de cielo despejado y nubes diurnas hacia tonos de azul más profundos y colores más apagados en `WeatherBackground3D.jsx`.
- **Vidrio Oscuro (Dark Glassmorphism)**: Se cambió el color de fondo de todos los paneles (contenedor principal, tarjetas de clima, pronósticos, formulario de búsqueda) de un vidrio blanco (`bg-white/10`) a un vidrio oscuro (`bg-black/20` a `bg-black/30`) para garantizar un buen contraste constante.
- **Mejora de Sombras y Blur**: Se incrementó el `backdrop-blur` en componentes clave y se ajustaron los estilos del scrollbar (`index.css`) para que coincidan con la nueva estética.
- **Ajuste de Gradientes de Respaldo**: Los gradientes CSS de fondo en `App.jsx` se oscurecieron para complementar los ajustes 3D y asegurar legibilidad.

Decisiones Técnicas (Trade-offs):
- En lugar de cambiar el color del texto dinámicamente según el clima, se optó por oscurecer los fondos y los paneles de la interfaz para mantener una estética unificada (texto blanco en todas partes) y evitar cálculos complejos o destellos no deseados durante las transiciones.
