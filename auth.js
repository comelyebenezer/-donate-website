// Simple password protection system
const PASSWORD_KEY = 'admin_password_hash';

function hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString();
}

function checkPassword() {
    const storedHash = localStorage.getItem(PASSWORD_KEY);
    return storedHash !== null;
}

function setupPassword(password) {
    const hash = hashPassword(password);
    localStorage.setItem(PASSWORD_KEY, hash);
}

function verifyPassword(password) {
    const storedHash = localStorage.getItem(PASSWORD_KEY);
    const inputHash = hashPassword(password);
    return storedHash === inputHash;
}

function logout() {
    localStorage.removeItem('admin_logged_in');
    window.location.href = 'login.html';
}

function showReset() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('backHome').style.display = 'none';
    document.getElementById('resetSection').classList.add('active');
}

function hideReset() {
    document.getElementById('resetSection').classList.remove('active');
    document.getElementById('backHome').style.display = 'block';
    document.getElementById('loginSection').classList.remove('hidden');
}

function resetAllData() {
    localStorage.removeItem('admin_password_hash');
    localStorage.removeItem('admin_logged_in');
    localStorage.removeItem('news');
    localStorage.removeItem('images');
    localStorage.removeItem('videos');
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const confirmGroup = document.getElementById('confirmGroup');
    const confirmInput = document.getElementById('confirmPassword');
    const loginBtn = document.getElementById('loginBtn');
    const messageEl = document.getElementById('loginMessage');
    const errorMsg = document.getElementById('errorMsg');
    const forgotLink = document.getElementById('forgotLink');

    const hasPassword = checkPassword();

    if (!hasPassword) {
        messageEl.textContent = 'Set up your admin password';
        confirmGroup.style.display = 'block';
        loginBtn.textContent = 'Set Password';
        forgotLink.style.display = 'none';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        errorMsg.style.display = 'none';
        
        const password = passwordInput.value;
        
        if (!hasPassword) {
            const confirmPassword = confirmInput.value;
            
            if (password.length < 6) {
                errorMsg.textContent = 'Password must be at least 6 characters';
                errorMsg.style.display = 'block';
                return;
            }
            
            if (password !== confirmPassword) {
                errorMsg.textContent = 'Passwords do not match';
                errorMsg.style.display = 'block';
                return;
            }
            
            setupPassword(password);
            localStorage.setItem('admin_logged_in', 'true');
            window.location.href = 'admin.html';
        } else {
            if (verifyPassword(password)) {
                localStorage.setItem('admin_logged_in', 'true');
                window.location.href = 'admin.html';
            } else {
                errorMsg.style.display = 'block';
                passwordInput.value = '';
            }
        }
    });

    // Password Reset Form
    const resetForm = document.getElementById('resetForm');
    if (resetForm) {
        resetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const newPassword = document.getElementById('newPassword').value;
            const confirmNewPassword = document.getElementById('confirmNewPassword').value;
            const resetErrorMsg = document.getElementById('errorMsg');
            
            if (newPassword.length < 6) {
                alert('Password must be at least 6 characters');
                return;
            }
            
            if (newPassword !== confirmNewPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if (confirm('Warning: Resetting your password will clear ALL admin data including news, images, and videos. Are you sure?')) {
                resetAllData();
                setupPassword(newPassword);
                alert('Password reset successfully! Please login with your new password.');
                window.location.reload();
            }
        });
    }
});
