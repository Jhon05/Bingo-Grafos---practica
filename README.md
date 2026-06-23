# Bingo Trivial Pursuit · Grafos y Árboles · Práctica libre

Versión modificada para jugar y practicar sin restricciones.

## Cambios realizados

- Sin contraseña docente de ingreso.
- Sin bloqueo por salir de pantalla completa.
- Sin anulación por cambiar de pestaña, minimizar ventana o perder foco.
- Sin bloqueo por imprimir, usar menú contextual, Escape, F12, PrintScreen u otros atajos.
- Ya no se fuerza pantalla completa al iniciar.
- Modo de tiempo libre por defecto:
  - duración general: libre, sin límite;
  - preguntas: sin límite por defecto.
- Se conserva el modo reto si se quiere activar tiempo por pregunta.
- Se conserva la nota visible, el tablero, las balotas, las figuras, el PDF final y el CSV.

## Regla de nota

```text
Nota = 2 × (aciertos / preguntas contestadas) + figuras completadas
```

La nota máxima es 5.0.

## Funcionamiento

1. Abre `index.html` o publica la carpeta en GitHub Pages.
2. Configura el nombre, la duración y el tiempo por pregunta.
3. Haz clic en **Iniciar práctica libre**.
4. Saca balotas, responde y completa las figuras.
5. Finaliza cuando quieras o cuando se jueguen las 60 balotas.
6. Descarga el informe PDF o CSV desde la pantalla final.

## Publicación en GitHub Pages

1. Crea un repositorio nuevo.
2. Sube todos los archivos de esta carpeta.
3. En GitHub ve a **Settings → Pages**.
4. En **Branch**, selecciona `main` y `/root`.
5. Guarda y abre el enlace generado.

## Archivos principales

- `index.html`: estructura del juego.
- `styles.css`: interfaz visual.
- `app.js`: lógica del Bingo, preguntas, nota e informes.
- `manifest.webmanifest`: configuración PWA.
- `service-worker.js`: registro básico para PWA.
- `.nojekyll`: evita problemas de publicación en GitHub Pages.
