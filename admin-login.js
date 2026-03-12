const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';
const SESSION_KEY = 'anan_admin_logged_in';

if (sessionStorage.getItem(SESSION_KEY) === 'true') {
    window.location.href = 'admin-dashboard.html';
}

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const message = document.getElementById('loginMessage');

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, 'true');
        message.textContent = 'Login berhasil. Mengarahkan ke dashboard...';
        message.style.color = '#0ea56b';
        window.location.href = 'admin-dashboard.html';
        return;
    }

    message.textContent = 'Username atau password salah.';
    message.style.color = '#e5484d';
});
