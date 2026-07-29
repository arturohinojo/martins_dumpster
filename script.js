const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('is-open');
    navToggle.textContent = siteNav.classList.contains('is-open') ? 'Close' : 'Menu';
  });
}

function handleContact(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const details = form.details.value.trim();

  if (name && details) {
    alert(`Thanks, ${name}! Your request has been received. We will contact you soon.`);
    form.reset();
  }
}
