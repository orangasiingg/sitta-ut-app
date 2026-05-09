const loginBtn = document.getElementById('loginBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const forgotModal = document.getElementById('forgotModal');
const registerModal = document.getElementById('registerModal');

const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const registerBtn = document.getElementById('registerBtn');

const closeForgot = document.querySelector('.close-forgot');
const closeRegister = document.querySelector('.close-register');
const closeBtnRegister = document.querySelector('.close-btn-register');



if (loginBtn) {
    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const emailValue = emailInput.value;
        const passwordValue = passwordInput.value;

        if (emailValue === "" || passwordValue === "") {
            alert("Email dan Password tidak boleh kosong!");
            return;
        }

        const validUser = dataPengguna.find(user => user.email === emailValue && user.password === passwordValue);


        if (validUser) {
            sessionStorage.setItem('aktifNama', validUser.nama);
            sessionStorage.setItem('aktifRole', validUser.role);

            alert(`Login berhasil! Selamat datang, ${validUser.nama}.`);
            window.location.href = "dashboard.html";
        }

        else if (emailValue === "admin@ut.ac.id" && passwordValue === "ut123") {
            sessionStorage.setItem('aktifNama', 'Admin SITTA');
            sessionStorage.setItem('aktifRole', 'Administrator');

            alert("Login berhasil sebagai Administrator!");
            window.location.href = "dashboard.html";
        }
        else {

            alert("Email/Password yang anda masukkan salah");
        }
    });
}

if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', function(e) {
        e.preventDefault();
        forgotModal.style.display = 'flex';
    });
}

if (closeForgot) {
    closeForgot.addEventListener('click', function() {
        forgotModal.style.display = 'none';
    });
}

if (registerBtn) {
    registerBtn.addEventListener('click', function(e) {
        e.preventDefault();
        registerModal.style.display = 'flex';
    });
}

if (closeRegister) {
    closeRegister.addEventListener('click', function() {
        registerModal.style.display = 'none';
    });
}

if (closeBtnRegister) {
    closeBtnRegister.addEventListener('click', function() {
        registerModal.style.display = 'none';
    });
}

window.addEventListener('click', function(e) {
    if (e.target === forgotModal) {
        forgotModal.style.display = 'none';
    }
});

function setDynamicGreeting() {
    const greetingElement = document.getElementById('greetingMessage');
    if (!greetingElement) return;

    const currentHour = new Date() .getHours();
    let greetingText = "Selamat Datang";
    
    if (currentHour >= 0 && currentHour < 11) {
        greetingText = "Selamat Pagi";
    } else if (currentHour >= 11 && currentHour < 15) {
        greetingText = "Selamat Siang";
    } else if (currentHour >= 15 && currentHour < 18) {
        greetingText = "Selamat Sore";
    } else {
        greetingText = "Selamat Malam";
    }
    const namaUser = sessionStorage.getItem('aktifNama') || "Mahasiswa";

    greetingElement.innerText = greetingText + ", " + namaUser;
}

document.addEventListener('DOMContentLoaded', setDynamicGreeting);

const searchBtn = document.getElementById('searchBtn');
const doInput = document.getElementById('doInput');
const trackingResult = document.getElementById('trackingResult');

if (searchBtn) {
    searchBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const doValue = doInput.value.trim();

        if (doValue === "") {
            alert("Silakan masukkan Nomor Delivery Order (DO) terlebih dahulu!");
            return;
        }

        const dataPaket = dataTracking[doValue];

        if (dataPaket) {
            
            document.getElementById('displayNama').innerText = dataPaket.nama;
            document.getElementById('displayDo').innerText = dataPaket.nomorDO;
            document.getElementById('displayEkspedisi').innerText = dataPaket.ekspedisi;
            document.getElementById('displayTotal').innerText = dataPaket.total;
            document.getElementById('displayStatus').innerText = dataPaket.status;

            const timelineList = document.getElementById('timelineList');
            timelineList.innerHTML = '';

            dataPaket.perjalanan.forEach((step, index) => {
                const li = document.createElement('li');

                li.className = index === 0 ? 'timeline-item active' : 'timeline-item';

                li.innerHTML = `
                    <div class="timeline-icon"><i class="fas ${index === 0 ? 'fa-check' : 'fa-box'}"></i></div>
                    <div class="timeline-content">
                        <h4>${step.keterangan}</h4>
                        <span class="time">${step.waktu}</span>
                    </div>
                `;
                timelineList.appendChild(li);
            });

            trackingResult.style.display = 'block';
        } else {

            alert("Nomor DO tidak ditemukan. Pastikan nomor yang Anda masukkan benar (Contoh: 2023005678)");
            trackingResult.style.display = 'none';
        }
    });
}

const stokTableBody = document.getElementById('stokTableBody');
const addStokBtn = document.getElementById('addStokBtn');
const addStokModal = document.getElementById('addStokModal');
const closeStokBtn = document.querySelector('.close-stok');
const addStokForm = document.getElementById('addStokForm');

function renderTabelStok() {
    if (!stokTableBody) return;

    stokTableBody.innerHTML = '';

    dataBahanAjar.forEach(function(item) {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td style="text-align: center;">
                <img src="${item.cover}" alt="Sampul" style="width: 50px; height: 70px; object-fit: cover; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            </td>
            <td>${item.kodeBarang}</td>
            <td>${item.namaBarang}</td>
            <td>${item.jenisBarang}</td>
            <td>${item.edisi}</td>
            <td>${item.stok}</td>
        `;

        stokTableBody.appendChild(row);
    });
}

if (stokTableBody) {
    renderTabelStok();
}

if (addStokBtn) {
    const userRole = sessionStorage.getItem('aktifRole');

    if (userRole !== 'Administrator') {
        addStokBtn.style.display = 'none';
    }

    else {
        addStokBtn.addEventListener('click', function() {
            addStokModal.style.display = 'flex';
        });
    }
}

if (closeStokBtn) {
    closeStokBtn.addEventListener('click', function() {
        addStokModal.style.display = 'none';
    });
}

window.addEventListener('click', function(e) {
    if (e.target === addStokModal) {
        addStokModal.style.display = 'none';
    }
});

if (addStokForm) {
    addStokForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Ambil data dari form HTML
        const kodeBaru = document.getElementById('inputKode').value;
        const namaBaru = document.getElementById('inputNama').value;
        const jenisBaru = document.getElementById('inputJenis').value;
        const edisiBaru = document.getElementById('inputEdisi').value;
        const stokBaru = document.getElementById('inputStok').value;

        // Tangkap file gambar yang diupload
        const fileInput = document.getElementById('inputSampul');
        let sampulURL = "";
        
        // Buat URL sementara dari gambar yang dipilih di laptop
        if (fileInput && fileInput.files && fileInput.files[0]) {
            sampulURL = URL.createObjectURL(fileInput.files[0]);
        }

        // Masukkan data ke array
        const dataBaru = {
            kodeLokasi: "-", // Dikosongkan karena tidak dipakai
            kodeBarang: kodeBaru.toUpperCase(),
            namaBarang: namaBaru,
            jenisBarang: jenisBaru.toUpperCase(), // <-- INI YANG TADI TYPO, SUDAH DIPERBAIKI
            edisi: edisiBaru,
            stok: parseInt(stokBaru),
            cover: sampulURL // Menyimpan URL gambar yang baru diupload
        };

        dataBahanAjar.push(dataBaru);
        renderTabelStok(); // Refresh tabel

        addStokModal.style.display = 'none'; // Tutup popup
        addStokForm.reset(); // Kosongkan isian form

        alert('Data bahan ajar beserta sampul berhasil ditambahkan!');
    });
}