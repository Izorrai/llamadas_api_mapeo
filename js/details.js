import { fetchPostById } from './api.js';

const postDiv = document.getElementById('post');

async function loadDetail() {
    
    const urlParams = new URLSearchParams(globalThis.location.search);
    const postId = urlParams.get('id');

    if (postId) {
        try {
            const post = await fetchPostById(postId);
            
            postDiv.innerHTML = `
                <h2>${post.title}</h2>
                <p><strong>ID del Post:</strong> ${post.id}</p>
                <p>${post.body}</p>
                <button onclick="window.history.back()">Volver</button>
            `;
        } catch (error) {
            console.error('Error loading post details:', error);
            postDiv.innerHTML = `<p>Error al cargar el detalle.</p>`;
        }
    }
}

await loadDetail();