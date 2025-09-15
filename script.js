document.getElementById('fetchJokeBtn').addEventListener('click', fetchJoke);

function fetchJoke() {
    fetch('https://official-joke-api.appspot.com/random_joke')
        .then(response => response.json())
        .then(data => {
            document.getElementById('jokeDisplay').innerText =
                `${data.setup} — ${data.punchline}`;
        })
        .catch(error => {
            console.error('Error fetching joke:', error);
            document.getElementById('jokeDisplay').innerText = 'Failed to fetch a joke.';
        });
}
