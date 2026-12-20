// Smooth scroll for contact button
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Animate skills on scroll
const skills = document.querySelectorAll('.skill');
window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight / 5 * 4;
    skills.forEach(skill => {
        const skillTop = skill.getBoundingClientRect().top;
        if(skillTop < triggerBottom) {
            skill.classList.add('active');
        }
    });
});