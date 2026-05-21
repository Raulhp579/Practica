const url = 'https://jsonplaceholder.typicode.com/posts';

export const getAlgo = async () => {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}