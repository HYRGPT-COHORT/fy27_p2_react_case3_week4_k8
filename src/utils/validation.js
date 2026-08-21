const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const namePattern = /^[A-Za-z\s]+$/;
const upperPattern = /[A-Z]/;
const lowerPattern = /[a-z]/;
const numberPattern = /\d/;
const specialPattern = /[^A-Za-z0-9]/;
export const validation = {
    required(value, label) {
        if (!value.trim()) {
            return `${label} is required`;
        }
        return '';
    },
    email(value) {
        if (!value.trim()) {
            return 'Email is required';
        }
        if (!emailPattern.test(value.trim())) {
            return 'Enter a valid email address';
        }
        return '';
    },
    name(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return 'Name is required';
        }
        if (!namePattern.test(trimmed)) {
            return 'Name can contain only letters and spaces';
        }
        const lettersOnlyLength = trimmed.replace(/\s/g, '').length;
        if (lettersOnlyLength < 6) {
            return 'Name must contain at least 6 alphabetic characters';
        }
        return '';
    },
    password(value) {
        if (!value) {
            return 'Password is required';
        }
        if (value.length < 8) {
            return 'Password must be at least 8 characters';
        }
        if (!upperPattern.test(value)) {
            return 'Password must contain at least one uppercase letter';
        }
        if (!lowerPattern.test(value)) {
            return 'Password must contain at least one lowercase letter';
        }
        if (!numberPattern.test(value)) {
            return 'Password must contain at least one number';
        }
        if (!specialPattern.test(value)) {
            return 'Password must contain at least one special character';
        }
        return '';
    },
    mobile(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return 'Mobile is required';
        }
        if (!/^\d{7,20}$/.test(trimmed)) {
            return 'Mobile must contain 7 to 20 digits';
        }
        return '';
    },
    quantity(value, availableStock) {
        if (!value.trim()) {
            return 'Quantity is required';
        }
        if (!/^\d+$/.test(value.trim())) {
            return 'Quantity must be a positive integer';
        }
        const quantity = Number(value);
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return 'Quantity must be a positive integer';
        }
        if (quantity > availableStock) {
            return 'Quantity cannot exceed available stock';
        }
        return '';
    },
};
