// Check if form is null
if (document.getElementById('productForm') === null) {
    console.error('Form not found!');
} else {
    console.log('Form found successfully');
}

// Simple validation function
function validateForm() {
    const form = document.getElementById('productForm');
    if (form === null) {
        return false;
    }

    const name = form.elements['name'].value.trim();
    const category = form.elements['category'].value;
    const price = form.elements['price'].value;
    const quantity = form.elements['quantity'].value;
    const color = form.elements['color'].value.trim();
    const image = form.elements['image'].value;

    let isValid = true;
    const message = document.getElementById('validationMessage');

    // Reset previous validation states
    message.className = 'validation-message';
    const inputs = form.querySelectorAll('.form-control, .form-select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });

    // Validate each field
    if (name === '') {
        form.elements['name'].classList.add('is-invalid');
        isValid = false;
    }

    if (category === '' || category === null) {
        form.elements['category'].classList.add('is-invalid');
        isValid = false;
    }

    if (price === '' || parseFloat(price) <= 0) {
        form.elements['price'].classList.add('is-invalid');
        isValid = false;
    }

    if (quantity === '' || parseInt(quantity) < 0) {
        form.elements['quantity'].classList.add('is-invalid');
        isValid = false;
    }

    if (color === '') {
        form.elements['color'].classList.add('is-invalid');
        isValid = false;
    }

    if (image === '') {
        // Add invalid class to the file input's parent for styling
        form.elements['image'].parentElement.classList.add('is-invalid');
        isValid = false;
    }

    // Show validation message
    if (isValid) {
        message.textContent = 'Form submitted successfully!';
        message.classList.add('validation-success');
        return true;
    } else {
        message.textContent = 'Please fill all required fields correctly.';
        message.classList.add('validation-error');
        return false;
    }
}

// Add form submission handler
document.getElementById('productForm').onsubmit = function (e) {
    e.preventDefault();
    return validateForm();
};

// Add reset handler to clear validation messages
document.getElementById('productForm').onreset = function () {
    const message = document.getElementById('validationMessage');
    message.className = 'validation-message';

    const inputs = document.querySelectorAll('.form-control, .form-select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });
};

// Update file upload button text
document.querySelector('input[type="file"]').onchange = function () {
    if (this.files.length > 0) {
        document.querySelector('.file-upload-btn').textContent = this.files[0].name;
    } else {
        document.querySelector('.file-upload-btn').textContent = 'Upload Image';
    }
};