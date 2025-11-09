const { ipcRenderer } = require('electron');

window.addEventListener('DOMContentLoaded', () => {

    const loginBtn = document.getElementById('loginBtn');
    const nameInput = document.getElementById('nameInput');
    const message = document.getElementById('message');

    if (loginBtn && nameInput) {
        loginBtn.addEventListener('click', () => {
            const username = nameInput.value.trim();

            if (!username) {
                message.textContent = "Please enter your name!";
                message.style.color = "red";
                return;
            }

            
            localStorage.setItem('currentUser', username);

            ipcRenderer.send('navigate-to-home');
        });
    }

    const userNameSpan = document.getElementById('user-name');
    if (userNameSpan) {
        const currentUser = localStorage.getItem('currentUser') || 'Guest';
        userNameSpan.textContent = currentUser;

        const signOutBtn = document.getElementById('signOutBtn');
        if (signOutBtn) {
            signOutBtn.addEventListener('click', () => {
                localStorage.removeItem('currentUser');
                ipcRenderer.send('navigate-to-login');
            });
        }
    }

});
