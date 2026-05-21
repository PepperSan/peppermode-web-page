const filterButtons = document.querySelectorAll('.filter-button');
const searchInput = document.querySelector('#searchInput');
const gameCards = document.querySelectorAll('.game-card');
const gameCounter = document.querySelector('#gameCounter');
const emptyMessage = document.querySelector('#emptyMessage');

let activeStatus = 'all';

function updateCatalogue() {
    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    gameCards.forEach((card) => {
        const status = card.dataset.status;
        const title = card.dataset.title.toLowerCase();
        const genre = card.dataset.genre.toLowerCase();

        const matchesStatus = activeStatus === 'all' || status === activeStatus;
        const matchesSearch = title.includes(searchText) || genre.includes(searchText);

        if (matchesStatus && matchesSearch) {
            card.classList.remove('hidden');
            visibleCount++;
        } else {
            card.classList.add('hidden');
        }
    });

    gameCounter.textContent = `${visibleCount} game${visibleCount === 1 ? '' : 's'} shown`;
    emptyMessage.classList.toggle('hidden', visibleCount !== 0);
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        activeStatus = button.dataset.status;
        updateCatalogue();
    });
});

searchInput.addEventListener('input', updateCatalogue);

updateCatalogue();
