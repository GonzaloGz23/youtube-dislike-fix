let lastVideoId = null;

// función para devolver el id del video desde la url
const getVideoId = () => {
    const url = new URL(window.location.href);

    return url.searchParams.get('v');
}

// función para obtener los dislikes desde la api
const fetchDislikes = async (videoId) => {
    const response = await fetch(`https://returnyoutubedislikeapi.com/votes?videoId=${videoId}`);

    if (!response.ok) return null;

    return await response.json();
}

// insertar un contador al lado del botón
const insertarDislikes = (dislikes) => {
    const container = document.querySelector('#top-level-buttons-computed');
    if (!container) return;

    let span = document.getElementById('custom-dislikes');

    if (!span) {
        span = document.createElement('span');
        span.id = 'custom-dislikes';
        span.style.marginLeft = '8px';
        span.style.marginLeft = 'white';
        container.appendChild(span);
    }

    span.textContent = `👎 ${dislikes}`;

}

const init = async () => {
    const videoId = getVideoId();

    if (!videoId || videoId === lastVideoId) return;

    lastVideoId = videoId;

    console.log("Nuevo video detectado", videoId);

    const data = await fetchDislikes(videoId);

    if (!data) return;

    console.log("Dislikes: ", data.dislikes);

    insertarDislikes(data.dislikes);
}

init();