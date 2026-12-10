# Las Claras · Invitación al cumple 28

Página que se va bajando como una historia: cada Clara aparece, dice su parte y al final hay un formulario que manda la invitación de Google Calendar por mail.

## Estructura

```
index.html            ← la página (todo lo editable está arriba del <script>)
media/                ← imágenes y videos de cada Clara
apps-script/Codigo.gs ← el código que recibe el formulario y manda la invitación
```

## 1. Cambiar textos, imágenes o sumar videos

En `index.html`, buscá `const CLARAS = [`. Cada Clara tiene:

- `dialogo`: lo que dice la Clara en su video (es el guion para Flow; no se muestra salvo que pongas `SUBTITULOS = true`)
- `img`: la imagen fija (por ejemplo `media/clara-squash.jpg`)
- `video`: el video de Flow; dejalo en `null` hasta que lo tengas
- `chip`: el dato destacado (fecha, hora, dirección)
- `bg`: el color de fondo

**Para sumar un video:** subilo a `media/` (por ejemplo `media/clara-squash.mp4`) y cambiá `video:null` por `video:'media/clara-squash.mp4'`. La imagen queda como portada mientras carga.

**Para las Claras que faltan** (nerd de la compu, potterhead, universitaria, militante): poné `img:'media/clara-nerd.jpg'` (o el nombre que uses) y desaparece el "llegando pronto".

Imágenes y videos: verticales 9:16 (las imágenes 3:4 también andan, se recortan un poco los costados). Videos: MP4, idealmente de menos de 4 MB cada uno. Para comprimir un video de Flow:

```
ffmpeg -i entrada.mp4 -vf "scale=720:-2" -c:v libx264 -crf 28 -preset veryfast -c:a aac -b:a 96k -movflags +faststart salida.mp4
```

(o HandBrake, con el preset "Fast 720p").

## 2. Formulario → invitación por mail (Google Apps Script)

1. Creá una **Google Sheet** nueva (por ejemplo "Respuestas cumple").
2. **Extensiones → Apps Script.** Borrá lo que haya y pegá el contenido de `apps-script/Codigo.gs`.
3. A la izquierda, en **Servicios (+)**, agregá **Google Calendar API**.
4. Arriba, elegí la función `crearEvento` y tocá **Ejecutar**. Aceptá los permisos. Esto crea el evento en tu calendario.
5. **Implementar → Nueva implementación → tipo: App web.**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
6. Copiá la URL que termina en `/exec` y pegala en `index.html`:
   ```js
   const SCRIPT_URL = 'https://script.google.com/macros/s/XXXX/exec';
   ```

Las respuestas quedan en la planilla. Quien responde "¡Obvio!" o "Capaz" queda invitado al evento y Google le manda el mail. Los invitados no ven los mails de los demás.

Mientras `SCRIPT_URL` esté vacía, el formulario funciona en modo prueba: no manda nada, pero muestra los botones para agendar.

> Si cambiás el código del script después, hacé **Implementar → Administrar implementaciones → editar → Nueva versión** para que se actualice sin cambiar la URL.

## 3. Publicar en GitHub Pages

1. Creá un repositorio en GitHub (por ejemplo `cumple-clara`) y subí todos estos archivos.
2. **Settings → Pages →** Source: *Deploy from a branch*, Branch: `main` / `(root)` → Save.
3. Al minuto queda en `https://TU-USUARIO.github.io/cumple-clara/`.
4. En `index.html`, cambiá `TU-USUARIO` y `TU-REPO` en la línea `og:image` para que el link se vea lindo en WhatsApp.

El repositorio gratis es público: cualquiera con el link ve la página (incluida la dirección).

## Guion para Flow (en orden)

| # | Clara | Dice |
|---|---|---|
| 1 | De siempre (manos en la cintura, entra caminando) | ¡Che! Te quiero invitar a mi cumple. Pero seguí scrolleando. |
| 2 | Lectora de Tolstói | Cumplo 28 años y quiero festejarlo con vos, pero seguí avanzando que te doy la data fina. |
| 3 | Beatlera | Lo voy a festejar el sábado 16… y sí, otra vez coincide con el BUM BUM, pero si seguís bajando te cuento más. |
| 4 | Squash | ¿El horario? Como siempre, medio que a la hora que quieras… yo desde las 20 hs te espero con algo para comer. |
| 5 | Nerd de la compu | ¿La dirección? La misma de todos los años: Gregorio Vélez 4280. Te dejo el link de Maps para que te sea aún más fácil. |
| 6 | Rastas | Yo también soy Clara. No preguntes mucho. |
| 7 | Potterhead | Yo también soy Clara. Y no hace falta mandar lechuza: confirmás al final… |
| 8 | Universitaria | Yo también soy Clara. Rendí mil finales, pero este es el más fácil: solo tenés que venir. |
| 9 | Fan de los Jonas | Vos traé ganas de cantar unos temazos, de tomar y comer algo rico. |
| 10 | Militante | Y como dice el General: mejor que decir es asistir. ¡DIGO!… hacer. |
| 11 | De siempre (manos arriba) | Bueno, en fin… te invitamos a nuestro cumple. Digo, a mi cumple. |

Los clips de Flow duran hasta 8 segundos: las frases largas (3, 4 y 5) conviene decirlas rápido o acortarlas.
