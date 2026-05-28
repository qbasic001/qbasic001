const searchButton = document.querySelector('.button-secondary');
const inputs = document.querySelectorAll('.search-field input');
const signupForm = document.getElementById('signup-form');

if (searchButton) {
  searchButton.addEventListener('click', () => {
    const service = inputs[0]?.value.trim() || 'home service';
    const location = inputs[1]?.value.trim() || 'your area';
    alert(`Searching for ${service} near ${location}...`);
  });
}

if (signupForm) {
  signupForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = signupForm.querySelector('[name="name"]').value.trim();
    const email = signupForm.querySelector('[name="email"]').value.trim();
    const accountType = signupForm.querySelector('[name="accountType"]:checked')?.value || 'customer';
    alert(`Welcome, ${name || 'new member'}! Your ${accountType} account is ready at ${email}.`);
    signupForm.reset();
  });
}
