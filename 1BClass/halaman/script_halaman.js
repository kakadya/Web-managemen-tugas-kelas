// ======================= PROTEKSI HALAMAN =======================
// Cek apakah user sudah login saat halaman dimuat
window.addEventListener('DOMContentLoaded', function() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    
    if (!loggedInUser || loggedInUser === 'Guest') {
        // Jika belum login, redirect ke halaman login
        alert('⚠️ Anda harus login terlebih dahulu!');
        window.location.href = 'index.html';
    }
});

// ======================= FUNGSI LOGOUT =======================
function handleLogout() {
    // Konfirmasi logout
    if (confirm('🚪 Apakah Anda yakin ingin logout?')) {
        // Tampilkan pesan loading
        const logoutBtn = document.querySelector('.logout-btn');
        logoutBtn.textContent = '⏳ Logging out...';
        logoutBtn.disabled = true;
        
        // Simulasi delay untuk UX yang lebih smooth
        setTimeout(() => {
            // Hapus data session/login dari localStorage
            localStorage.removeItem('loggedInUser');
            
            // Redirect ke halaman login
            window.location.href = 'index.html';
        }, 500);
    }
}

// ======================= AMBIL USERNAME DARI LOGIN ==========================
const loggedInUser = localStorage.getItem('loggedInUser') || 'Guest';

// Tampilkan username di halaman
document.addEventListener('DOMContentLoaded', () => {
    const usernameDisplay = document.getElementById('username-display');
    if (usernameDisplay) {
        usernameDisplay.textContent = `Hi, ${loggedInUser}!`;
    }
});

// ======================= TAB SWITCH ==========================
function showSection(id) {
    document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");

    document.querySelectorAll(".tabs button").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    renderAll();
}

// ======================= HAK AKSES ADMIN =======================
const adminUsers = ["KADYA"];
function isAdmin() {
    return adminUsers.includes(loggedInUser);
}

// ======================= DOSEN MAP ==========================
const dosenMap = {
    "KEPEMIMPINAN DAN MANAJEMEN ORGANISASI": "AGUS DEDI SUBAGJA",
    "BAHASA INGGRIS": "IDA MAULIDA",
    "KOMPUTER I": "RINO GUPITHA",
    "KONSEP SISTEM INFORMASI": "JAJA",
    "BAHASA INDONESIA": "RUSWANTO, M.Pd",
    "PENGANTAR TEKNOLOGI INFORMASI": "MAYA DESTRIANI",
    "AGAMA": "ROHMAT AWALUDIN",
    "PENDIDIKAN PANCASILA": "MOH. ASEP SUHARNA",
    "DESAIN WEB": "BAGUS ALI AKBAR"
};

// ======================= STORAGE ==========================
function loadTasks() {
    return JSON.parse(localStorage.getItem("tugas")) || [];
}
function saveTasks(arr) {
    localStorage.setItem("tugas", JSON.stringify(arr));
}

// ======================= RENDER LIST ==========================
function renderAll() {
    renderIndividu();
    renderKelompok();
}

function renderIndividu() {
    const list = document.getElementById("tugas-individu-list");
    list.innerHTML = "";

    let data = loadTasks().filter(t => t.jenis === "Individu");

    if (!data.length) {
        list.innerHTML = "<br><p style='color: white;'>Tidak ada tugas individu.</p>";
        return;
    }

    data.forEach((t, index) => {
        const div = document.createElement("div");
        div.className = "task-item " + (t.done ? "done-task" : "");

        div.innerHTML = `
            <div class="task-header">${t.tugas}</div>
            <div class="task-meta">
                <span><b>Mata Kuliah:</b> ${t.matkul}</span>
                <span><b>Dosen:</b> ${t.dosen}</span>
                <span><b>Deadline:</b> ${t.deadline}</span>
                <span><b>Diupload oleh:</b> ${t.uploader || 'Unknown'}</span>
            </div>

            <div class="task-actions">
                ${(t.uploader === loggedInUser || isAdmin()) ?
                    `<button class="done-btn" onclick="markDone(${t.id})">${t.done ? 'Belum' : 'Selesai'}</button>` 
                : ''}

                ${(t.uploader === loggedInUser || isAdmin()) ?
                    `<button class="del-btn" onclick="deleteTask(${t.id})">Hapus</button>`
                : ''}
            </div>
        `;
        list.appendChild(div);
    });
}

function renderKelompok() {
    const list = document.getElementById("tugas-kelompok-list");
    list.innerHTML = "";

    let data = loadTasks().filter(t => t.jenis === "Kelompok");

    if (!data.length) {
        list.innerHTML = "<br><p style='color: white;'>Tidak ada tugas kelompok.</p>";
        return;
    }

    data.forEach((t, index) => {
        const div = document.createElement("div");
        div.className = "task-item " + (t.done ? "done-task" : "");

        div.innerHTML = `
            <div class="task-header">${t.tugas}</div>
            <div class="task-meta">
                <span><b>Ketua:</b> ${t.nama}</span>
                <span><b>Mata Kuliah:</b> ${t.matkul}</span>
                <span><b>Dosen:</b> ${t.dosen}</span>
                <span><b>Kelompok:</b> ${t.kelompok}</span>
                <span><b>Anggota:</b> ${t.anggota}</span>
                <span><b>Deadline:</b> ${t.deadline}</span>
                <span><b>Diupload oleh:</b> ${t.uploader || 'Unknown'}</span>
            </div>

            <div class="task-actions">
                ${(t.uploader === loggedInUser || isAdmin()) ?
                    `<button class="done-btn" onclick="markDone(${t.id})">${t.done ? 'Belum' : 'Selesai'}</button>` 
                : ''}

                ${(t.uploader === loggedInUser || isAdmin()) ?
                    `<button class="del-btn" onclick="deleteTask(${t.id})">Hapus</button>`
                : ''}
            </div>
        `;
        list.appendChild(div);
    });
}

// ======================= MARK DONE ==========================
function markDone(taskId) {
    let tasks = loadTasks();
    let t = tasks.find(t => t.id === taskId);
    if (!t) return;

    if (t.uploader !== loggedInUser && !isAdmin()) {
        alert("Kamu tidak bisa menyelesaikan tugas milik orang lain!");
        return;
    }

    t.done = !t.done;
    saveTasks(tasks);
    renderAll();
}

// ======================= DELETE ==========================
function deleteTask(taskId) {
    let tasks = loadTasks();
    const t = tasks.find(t => t.id === taskId);

    if (t.uploader !== loggedInUser && !isAdmin()) {
        alert("Kamu tidak bisa menghapus tugas milik orang lain!");
        return;
    }

    tasks = tasks.filter(t => t.id !== taskId);
    saveTasks(tasks);
    renderAll();
}

// ======================= SUBMIT FORM ==========================
document.getElementById("form-individu").addEventListener("submit", e => {
    e.preventDefault();

    const tugas = document.getElementById("input-individu-tugas").value;
    const matkul = document.getElementById("input-individu-matkul").value;
    const deadline = document.getElementById("input-individu-deadline").value;

    let arr = loadTasks();

    arr.push({
        id: Date.now(),
        jenis: "Individu",
        tugas,
        matkul,
        deadline,
        dosen: dosenMap[matkul] || "-",
        uploader: loggedInUser,
        done: false
    });

    saveTasks(arr);

    showToast("✔ Tugas individu berhasil disimpan!");

    e.target.reset();
    renderAll();
});

document.getElementById("form-kelompok").addEventListener("submit", e => {
    e.preventDefault();

    const ketua = document.getElementById("input-kelompok-ketua").value;
    const tugas = document.getElementById("input-kelompok-nama-tugas").value;
    const matkul = document.getElementById("input-kelompok-matkul").value;
    const kelompok = document.getElementById("input-kelompok-nama").value;
    const anggota = document.getElementById("input-kelompok-anggota").value;
    const deadline = document.getElementById("input-kelompok-deadline").value;

    let arr = loadTasks();

    arr.push({
        id: Date.now(),
        jenis: "Kelompok",
        tugas,
        matkul,
        deadline,
        kelompok,
        anggota,
        nama: ketua,
        dosen: dosenMap[matkul] || "-",
        uploader: loggedInUser,
        done: false
    });

    saveTasks(arr);
    
    showToast("✔ Tugas kelompok berhasil disimpan!");

    e.target.reset();
    renderAll();
});

// Render awal
renderAll();

function showToast(message) {
    const old = document.querySelector('.toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 50);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ======================= GRAFIK STATISTIK ==========================
let chartInstance = null;

function renderChart() {
    const tasks = loadTasks();
    
    // Hitung jumlah tugas per mata kuliah
    const matkulCount = {};
    
    tasks.forEach(task => {
        const matkul = task.matkul;
        if (matkulCount[matkul]) {
            matkulCount[matkul]++;
        } else {
            matkulCount[matkul] = 1;
        }
    });

    // Ubah ke array untuk Chart.js
    const labels = Object.keys(matkulCount);
    const data = Object.values(matkulCount);

    // Warna gradient untuk setiap bar
    const colors = [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
        '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF9F40'
    ];

    const ctx = document.getElementById('matkulChart');
    
    if (!ctx) return;

    // Hapus chart lama jika ada
    if (chartInstance) {
        chartInstance.destroy();
    }

    // Buat chart baru
    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Jumlah Tugas',
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderColor: colors.slice(0, labels.length).map(c => c + 'CC'),
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#fff',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                title: {
                    display: true,
                    text: 'Distribusi Tugas Berdasarkan Mata Kuliah',
                    color: '#fff',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        color: '#fff',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#fff',
                        font: {
                            size: 10
                        },
                        maxRotation: 0,
                        minRotation: 0
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Update chart setiap kali render
const originalRenderAll = renderAll;
renderAll = function() {
    originalRenderAll();
    renderChart();
};

// Render chart pertama kali
renderChart();