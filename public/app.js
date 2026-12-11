document.addEventListener('DOMContentLoaded', () => {
    fetch('data/events.json')
        .then(response => response.json())
        .then(events => {
            const container = document.getElementById('events-container');
            events.forEach(event => {
                const card = document.createElement('div');
                card.className = 'event-card';
                card.innerHTML = `
                    <h2>${event.titre}</h2>
                    <p><strong>Date:</strong> ${event.date}</p>
                    <p><strong>Lieu:</strong> ${event.lieu}</p>
                    <p><strong>Catégorie:</strong> ${event.categorie}</p>
                    <p>${event.description}</p>
                `;
                container.appendChild(card);
            });
        })
        .catch(error => console.error('Erreur:', error));
});