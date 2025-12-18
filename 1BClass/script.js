document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('loginContainer');
    const form = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');

    // === ANIMASI EXPAND ===
    const expandUp = () => container.classList.add('expanded');

    const expandDown = () => {
        const isFocused =
            document.activeElement === usernameInput ||
            document.activeElement === passwordInput;

        if (!container.matches(':hover') && !isFocused) {
            container.classList.remove('expanded');
        }
    };

    container.addEventListener('mouseenter', expandUp);
    container.addEventListener('mouseleave', expandDown);
    usernameInput.addEventListener('focus', expandUp);
    passwordInput.addEventListener('focus', expandUp);
    usernameInput.addEventListener('blur', expandDown);
    passwordInput.addEventListener('blur', expandDown);

    // === LOGIN ===
    const users = [
        { username: "RESTU", password: "BCLASS"},
        { username: "ADZAN", password: "BCLASS"},
        { username: "ILHAM", password: "BCLASS"},
        { username: "ANI", password: "BCLASS"},
        { username: "BAGUS", password: "BCLASS"},
        { username: "REKSA", password: "BCLASS"},
        { username: "DANI", password: "BCLASS" },
        { username: "ANDIKA", password: "BCLASS" },
        { username: "SYAUQILLAH", password: "BCLASS" },
        { username: "SANNY", password: "BCLASS" },
        { username: "RIDWAN", password: "BCLASS" },
        { username: "HERDI", password: "BCLASS" },
        { username: "RASYA", password: "BCLASS" },
        { username: "HASYAM", password: "BCLASS" },
        { username: "GILANG", password: "BCLASS" },
        { username: "SYADID", password: "BCLASS" },
        { username: "IKHSAN", password: "BCLASS" },
        { username: "KADYA", password: "BCLASS" },
        { username: "TIYAS", password: "BCLASS" },
        { username: "CHANDRA", password: "BCLASS" },
        { username: "LEXI", password: "BCLASS" },
        { username: "ILMY", password: "BCLASS" },
        { username: "BINTANG", password: "BCLASS" },
        { username: "HADI", password: "BCLASS" },
        { username: "AGNI", password: "BCLASS" },
        { username: "TRISNA", password: "BCLASS" },
        { username: "BINTANGJIDDAN", password: "BCLASS" },
        { username: "DESTA", password: "BCLASS" },
        { username: "FADHLAN", password: "BCLASS" },
        { username: "SELFIA", password: "BCLASS" },
        { username: "SONI", password: "BCLASS" },
        { username: "RAFLI", password: "BCLASS" },
        { username: "ARYA", password: "BCLASS" },
        { username: "SUTAN", password: "BCLASS" },
        { username: "WILDAN", password: "BCLASS" },
        { username: "SANSAN", password: "BCLASS" },
        { username: "Iqbal", password: "Iqbal" }
    ];

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const user = usernameInput.value.trim();
        const pass = passwordInput.value.trim();

        errorMessage.textContent = "";

        const found = users.find(u => u.username === user && u.password === pass);

        if (found) {
            // ✅ SIMPAN USERNAME KE LOCALSTORAGE
            localStorage.setItem('loggedInUser', user);
            
            window.location.href = "halaman/halaman.html";
        } else {
            errorMessage.textContent = "Username atau Password salah!";
            passwordInput.value = "";
            passwordInput.focus();
        }
    });
});