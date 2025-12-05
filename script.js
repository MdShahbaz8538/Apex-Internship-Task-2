const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const toastBox = document.getElementById('toastBox');

// Event Listener for Submit
form.addEventListener('submit', async function(e) {
    e.preventDefault();

    // 1. Validate Inputs
    const isNameValid = validateField(document.getElementById('name'), 'Name cannot be empty');
    const isEmailValid = validateEmail();

    if (!isNameValid || !isEmailValid) {
        // Add shake animation to container if invalid
        document.querySelector('.container').classList.add('shake');
        setTimeout(() => document.querySelector('.container').classList.remove('shake'), 400);
        return;
    }

    // 2. Simulate API Call (Loading State)
    startLoading();

    // Simulate 2 second server delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 3. Success Action
    stopLoading();
    showToast("Message sent successfully!");
    form.reset();
    resetIcons();
});

// Helper: Start Loading Animation
function startLoading() {
    const btnText = document.querySelector('.btn-text');
    const btnIcon = document.querySelector('.btn-icon');
    const spinner = document.querySelector('.spinner');

    submitBtn.disabled = true;
    btnText.textContent = "Sending...";
    btnIcon.style.display = "none";
    spinner.style.display = "block";
}

// Helper: Stop Loading Animation
function stopLoading() {
    const btnText = document.querySelector('.btn-text');
    const btnIcon = document.querySelector('.btn-icon');
    const spinner = document.querySelector('.spinner');

    submitBtn.disabled = false;
    btnText.textContent = "Send Message";
    btnIcon.style.display = "inline";
    spinner.style.display = "none";
}

// Validation: Generic Field
function validateField(input, msg) {
    const wrapper = input.parentElement;
    const errorMsg = wrapper.nextElementSibling; // The small tag

    if (input.value.trim() === "") {
        setError(wrapper, errorMsg, msg);
        return false;
    } else {
        setSuccess(wrapper, errorMsg);
        return true;
    }
}

// Validation: Email Specific
function validateEmail() {
    const emailInput = document.getElementById('email');
    const wrapper = emailInput.parentElement;
    const errorMsg = wrapper.nextElementSibling;
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!emailInput.value.match(pattern)) {
        setError(wrapper, errorMsg, "Please enter a valid email");
        return false;
    } else {
        setSuccess(wrapper, errorMsg);
        return true;
    }
}

// Visual Helpers
function setError(wrapper, errorMsgElement, msg) {
    wrapper.classList.add('error');
    wrapper.classList.remove('success');
    wrapper.querySelector('.error-icon').style.display = 'block';
    wrapper.querySelector('.success-icon').style.display = 'none';
    errorMsgElement.textContent = msg;
    errorMsgElement.style.display = 'block';
}

function setSuccess(wrapper, errorMsgElement) {
    wrapper.classList.add('success');
    wrapper.classList.remove('error');
    wrapper.querySelector('.error-icon').style.display = 'none';
    wrapper.querySelector('.success-icon').style.display = 'block';
    errorMsgElement.style.display = 'none';
}

function resetIcons() {
    document.querySelectorAll('.input-wrapper').forEach(wrapper => {
        wrapper.classList.remove('success', 'error');
        wrapper.querySelector('.success-icon').style.display = 'none';
        wrapper.querySelector('.error-icon').style.display = 'none';
    });
}

// Toast Notification Logic
function showToast(msg) {
    let toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
    toastBox.appendChild(toast);

    // Remove toast after 4 seconds
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// Real-time validation listener (removes error as you type)
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        if(this.parentElement.classList.contains('error')) {
            this.parentElement.classList.remove('error');
            this.parentElement.querySelector('.error-icon').style.display = 'none';
            this.parentElement.nextElementSibling.style.display = 'none';
        }
    });
});