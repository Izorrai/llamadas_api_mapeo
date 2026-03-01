
const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchAllPosts() {
    const response = await fetch(BASE_URL);
    if (!response.ok) throw new Error('Error al obtener posts');
    return await response.json();
}


export async function fetchPostById(id) {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) throw new Error('Error al obtener el detalle');
    return await response.json();
}