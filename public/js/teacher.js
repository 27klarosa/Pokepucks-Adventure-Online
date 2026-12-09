document.querySelectorAll('.add-slammer-toggle').forEach((button) => {
    button.addEventListener('click', () => {
    const menu = button.closest('.player-controls').querySelector('.slammer-menu');
    menu.hidden = !menu.hidden;
    button.setAttribute('aria-expanded', String(!menu.hidden));
    });
});