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
