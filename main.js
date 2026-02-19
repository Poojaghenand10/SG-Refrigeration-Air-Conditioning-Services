document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Form Validation
    const bookingForm = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            const name = document.getElementById('name');
            const phone = document.getElementById('phone');
            const service = document.getElementById('service');

            // Reset errors
            document.querySelectorAll('.error-message').forEach(err => err.style.display = 'none');
            document.querySelectorAll('input, select').forEach(el => el.classList.remove('invalid'));

            // Name validation
            if (name.value.trim().length < 2) {
                document.getElementById('nameError').style.display = 'block';
                name.classList.add('invalid');
                isValid = false;
            }

            // Phone validation (simple regex)
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phone.value.trim().replace(/\D/g, ''))) {
                document.getElementById('phoneError').style.display = 'block';
                phone.classList.add('invalid');
                isValid = false;
            }

            // Service validation
            if (service.value === "") {
                document.getElementById('serviceError').style.display = 'block';
                service.classList.add('invalid');
                isValid = false;
            }

            if (isValid) {
                // Simulate form submission
                bookingForm.style.display = 'none';
                successMessage.style.display = 'block';

                // Reset form after delay (optional)
                setTimeout(() => {
                    bookingForm.reset();
                }, 1000);
            }
        });
    }

    // Scroll Header Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.height = '70px';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
            header.style.height = '80px';
        }
    });
});
