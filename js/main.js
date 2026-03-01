import { fetchAllPosts } from './api.js';
import { randomBoolean } from '../helpers/randomData.js';

const postsDiv = document.getElementById('posts');

async function init() {
    try {
        const rawPosts = await fetchAllPosts();

        
        const mappedPosts = rawPosts.map(post => ({
            ...post,
            published: randomBoolean()
        }));

        
        const publishedPosts = mappedPosts.filter(post => post.published);

        
        renderPosts(publishedPosts);

    } catch (error) {
        console.error('Error al cargar posts:', error);
        postsDiv.innerHTML = `<p>Error al cargar los datos.</p>`;
    }
}

function renderPosts(posts) {
    postsDiv.innerHTML = ''; 
    
    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        
        
        card.innerHTML = `<h3><span>Título:</span> ${post.title}</h3>`;
        
        card.onclick = () => {
            globalThis.location.href = `./details.html?id=${post.id}`;
        };

        postsDiv.appendChild(card);
    });
}

await init();