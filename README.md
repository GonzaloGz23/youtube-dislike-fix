# 👎 YouTube Dislike Restorer

Una extensión de navegador (Manifest V3) que restaura el contador de **dislikes** en YouTube, utilizando los datos de la API pública [Return YouTube Dislike](https://returnyoutubedislike.com/).

> ⚠️ Proyecto de práctica. No modifica el botón original de YouTube, sino que inserta un contador adicional junto a él.

---

## 🚀 ¿Cómo funciona?

1. Detecta el `videoId` desde la URL del video actual.
2. Consulta la API de [returnyoutubedislikeapi.com](https://returnyoutubedislikeapi.com/) para obtener el conteo de dislikes.
3. Inyecta un nuevo nodo `<span>` con el emoji 👎 y el número de dislikes, posicionado junto a los botones de interacción del video.

```
👎 12,345
```

---

## 📁 Estructura del proyecto

```
youtube-dislike-fix/
├── manifest.json   # Configuración de la extensión (Manifest V3)
├── content.js      # Lógica principal: detección de video e inyección del contador
└── styles.css      # Estilos (en desarrollo)
```

---

## 🛠️ Instalación manual (modo desarrollador)

1. Clona o descarga este repositorio:
   ```bash
   git clone https://github.com/GonzaloGz23/youtube-dislike-fix.git
   ```

2. Abre tu navegador basado en Chromium (Chrome, Brave, Edge, etc.) y navega a:
   ```
   chrome://extensions/
   ```

3. Activa el **Modo de desarrollador** (esquina superior derecha).

4. Haz clic en **"Cargar extensión sin empaquetar"** y selecciona la carpeta del proyecto.

5. ¡Listo! Abre cualquier video de YouTube y verás el contador de dislikes.

---

## 🔧 Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| JavaScript (Vanilla) | Lógica de la extensión |
| Chrome Extensions API (MV3) | Integración con el navegador |
| [Return YouTube Dislike API](https://returnyoutubedislike.com/) | Fuente de datos de dislikes |
| HTML/CSS | Inyección del contador en el DOM |

---

## ⚙️ Permisos requeridos

- `activeTab` — Acceso a la pestaña activa.
- `scripting` — Inyección de scripts en la página.
- Host permissions sobre `youtube.com` y `returnyoutubedislikeapi.com`.

---

## 📌 Limitaciones conocidas

- El contador se inserta como un **nodo nuevo**, no modifica el botón original de YouTube.
- La extensión solo se ejecuta una vez por carga de página. Para videos cargados dinámicamente (navegación en SPA), puede ser necesario recargar.
- Los datos de dislikes provienen de estimaciones de la API pública y pueden no ser 100% precisos.

---

## 💡 Posibles mejoras

- [ ] Soporte para navegación sin recarga (YouTube es una SPA — usar `MutationObserver` o `yt-navigate-finish`).
- [ ] Estilizar el contador para que se integre visualmente con el diseño de YouTube.
- [ ] Formatear el número (ej: `12.3K` en lugar de `12345`).
- [ ] Soporte para Firefox (WebExtensions API).

---

## 📄 Licencia

MIT — libre para usar, modificar y distribuir.
