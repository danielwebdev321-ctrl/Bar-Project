

const navBtns = document.querySelectorAll('.navBtn');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {

        navBtns.forEach(item => {
            item.classList.remove('active-btn');
        });

        btn.classList.add('active-btn');
    });
});