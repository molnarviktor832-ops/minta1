const regModal = document.getElementById('reg-modal');
const loginModal = document.getElementById('login-modal');
const welcomeModal = document.getElementById('welcome-modal');
const confirmModal = document.getElementById('confirm-modal');
const welcomeMessage = document.getElementById('welcome-message');
const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const confirmYes = document.getElementById('confirm-yes');
const confirmNo = document.getElementById('confirm-no');
const userNameDisplay = document.getElementById('user-name-display');
const avatarInput = document.getElementById('avatar-input');
const avatarPreview = document.getElementById('avatar-preview');
const avatarPlaceholder = document.getElementById('avatar-placeholder');
const avatarLabel = document.querySelector('label[for="avatar-input"]');
const authButtons = document.getElementById('auth-buttons');
const logoutContainer = document.getElementById('logout-container');
const menuLogoutBtn = document.getElementById('menu-logout-btn');
const profileLabel = document.getElementById('profile-label');

function updateDisplayName() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const storedName = localStorage.getItem('username');
    const storedAvatar = localStorage.getItem('userAvatar');

    if (isLoggedIn && storedName) {
        userNameDisplay.textContent = storedName;
        if (storedAvatar) {
            avatarPreview.src = storedAvatar;
            avatarPreview.classList.remove('hidden');
            avatarPlaceholder.classList.add('hidden');
        }
        authButtons.classList.add('hidden');
        logoutContainer.classList.remove('hidden');
    } else {
        userNameDisplay.textContent = "Vendég";
        avatarPreview.classList.add('hidden');
        avatarPlaceholder.classList.remove('hidden');
        avatarPreview.src = "";
        authButtons.classList.remove('hidden');
        logoutContainer.classList.add('hidden');
    }
}

updateDisplayName();

// Figyeljük a kattintásokat a dokumentumon a modális ablakok és a menü vezérléséhez
document.addEventListener('click', function(event) {
    const profileToggle = document.getElementById('profile-toggle');
    const profileContainer = document.getElementById('profile-menu-container');

    if (event.target.tagName === 'A' && event.target.textContent.includes('REGISZTRÁCIÓ')) {
        event.preventDefault();
        regModal.classList.remove('hidden');
        profileToggle.checked = false;
        return;
    }

    if (event.target.tagName === 'A' && event.target.textContent.includes('BEJELENTKEZÉS')) {
        event.preventDefault();
        loginModal.classList.remove('hidden');
        profileToggle.checked = false;
        return;
    }

    // Ha a menü nyitva van (checked), és a kattintás a profil konténerén kívül történt, zárjuk be
    if (profileToggle.checked && !profileContainer.contains(event.target)) {
        profileToggle.checked = false;
    }
});

avatarLabel.addEventListener('click', function(event) {
    if (event.target === avatarInput) return;
    event.preventDefault();
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
        alert("Kérjük, előbb regisztráljon vagy jelentkezzen be a profilkép megváltoztatásához!");
        return;
    }
    confirmModal.classList.remove('hidden');
});

confirmYes.addEventListener('click', function() {
    confirmModal.classList.add('hidden');
    avatarInput.click();
});

confirmNo.addEventListener('click', function() {
    confirmModal.classList.add('hidden');
});

signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const usernameValue = document.getElementById('username').value;
    const emailValue = document.getElementById('email').value;
    const storedEmail = localStorage.getItem('userEmail');

    if (localStorage.getItem('hasAccount') === 'true' && emailValue === storedEmail) {
        alert("Ez az e-mail cím már regisztrálva van! Kérjük, jelentkezzen be.");
        regModal.classList.add('hidden');
        loginModal.classList.remove('hidden');
        return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('hasAccount', 'true');
    localStorage.setItem('username', usernameValue);
    localStorage.setItem('userEmail', emailValue);
    regModal.classList.add('hidden');
    updateDisplayName();
    
    welcomeMessage.textContent = "Üdvözöljük a weboldalunkon, " + usernameValue + "!";
    welcomeModal.classList.remove('hidden');
});

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const emailInput = document.getElementById('login-email').value;
    const storedEmail = localStorage.getItem('userEmail');
    const storedName = localStorage.getItem('username');

    if (localStorage.getItem('hasAccount') === 'true' && emailInput === storedEmail) {
        localStorage.setItem('isLoggedIn', 'true');
        loginModal.classList.add('hidden');
        updateDisplayName();
        welcomeMessage.textContent = "Üdvözöljük újra a weboldalunkon, " + (storedName || "Felhasználó") + "!";
        welcomeModal.classList.remove('hidden');
    } else {
        alert("Helytelen e-mail cím vagy nincs ilyen regisztrált felhasználó!");
    }
});

logoutBtn.addEventListener('click', handleLogout);
menuLogoutBtn.addEventListener('click', handleLogout);

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userAvatar');
    alert("Sikeresen kijelentkezve!");
    location.reload();
}

avatarInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const base64Image = e.target.result;
            avatarPreview.src = base64Image;
            avatarPreview.classList.remove('hidden');
            avatarPlaceholder.classList.add('hidden');
            localStorage.setItem('userAvatar', base64Image);
        }
        reader.readAsDataURL(file);
    }
});