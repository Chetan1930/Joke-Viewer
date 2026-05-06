BASE_URL = 'https://api.freeapi.app/api/v1/public/randomjokes';

async function getJoke() {
    try {
        const response = await fetch(BASE_URL);
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error('Error fetching joke:', error);
        return null;
    }
}


async function displayJoke() {
    const jokeData = await getJoke();
    if (jokeData) {
        console.log(jokeData.data.data);
        const joke_array = jokeData.data.data;
        for(let i=0; i<joke_array.length; i++) {
            console.log(joke_array[i].content);
        }
        const jokeElement = document.getElementById('joke');
        jokeElement.textContent = jokeData.data.data;
    }
    else {
        console.log('No joke data available');
    }
}

displayJoke();