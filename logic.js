const BASE_URL = 'https://api.freeapi.app/api/v1/public/randomjokes';

const jokeElement = document.getElementById('joke');
const jokeCategoryElement = document.getElementById('joke-category');
const statusElement = document.getElementById('status');
const newJokeButton = document.getElementById('new-joke');

async function getJokes() {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    return data?.data?.data || [];
}

function showStatus(message, variant = 'info') {
    statusElement.textContent = message;
    statusElement.className = `status-message ${variant}`;
}

function renderJoke(joke) {
    jokeElement.textContent = joke.content || 'No joke content available.';
    const categories = Array.isArray(joke.categories) && joke.categories.length > 0
        ? joke.categories.join(', ')
        : 'general';
    jokeCategoryElement.textContent = `Category: ${categories}`;
}

async function displayJoke() {
    jokeElement.textContent = 'Loading your joke...';
    jokeCategoryElement.textContent = '';
    showStatus('Fetching a fresh joke...', 'info');

    try {
        const jokes = await getJokes();
        if (!jokes.length) {
            throw new Error('No jokes were returned by the API.');
        }

        const randomIndex = Math.floor(Math.random() * jokes.length);
        renderJoke(jokes[randomIndex]);
        showStatus('Enjoy the joke! Click the button for another one.', 'success');
    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeElement.textContent = 'Sorry, we could not load a joke right now.';
        showStatus('Unable to fetch jokes. Try again later.', 'error');
    }
}

newJokeButton.addEventListener('click', displayJoke);
document.addEventListener('DOMContentLoaded', displayJoke);