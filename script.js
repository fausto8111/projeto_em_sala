const formNewsletter = document.getElementById('form-newsletter');
const emailInput = document.getElementById('email-input');

if (formNewsletter) {
    formNewsletter.addEventListener('submit', function (event) {
        event.preventDefault();
        
        const email = emailInput.value;
        
        alert(`THX for joining our community: ${email}`);
        emailInput.value = "";
    });
}