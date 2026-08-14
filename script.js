console.log("Dailyboard siap dijalankan!");

const app= document.getElementById("app");

const tombolDarkMode = document.createElement("button");
tombolDarkMode.id = "toggle-tema";
tombolDarkMode.textContent= "Dark Mode";
app.insertBefore(tombolDarkMode, app.firstChild);

const status=document.createElement("p");
status.id="status";
status.textContent="Memuat data...";
app.appendChild(status);

const judul = document.createElement("h2");
judul.textContent = "Selamat datang di DailyBoard!";
app.appendChild(judul);

const tugas = document.createElement("section");
const judulTugas = document.createElement("h3");;
judulTugas.textContent="Tugas";
const label = document.createElement("label");
label.textContent="Nama Tugas";
const input=document.createElement("input");
input.placeholder="Tambahkan tugas..";
const cariTugas = document.createElement("input");
cariTugas.id ="cari-tugas";
cariTugas.placeholder = "Cari Tugas Kamu...";

const tombol = document.createElement("button");
tombol.textContent = "Tambah";
const list = document.createElement("ul");
list.id="daftar-tugas";
const semua = document.createElement("button")
semua.textContent="Semua";
const selesai = document.createElement("button")
selesai.textContent="Selesai";
const belum = document.createElement("button")
belum.textContent="Belum Selesai";

tugas.appendChild(judulTugas);
app.appendChild(tugas);
tugas.appendChild(label);
tugas.appendChild(cariTugas);
tugas.appendChild(input);
tugas.appendChild(tombol);
tugas.appendChild(list);
tugas.appendChild(semua)
tugas.appendChild(selesai)
tugas.appendChild(belum)


const catatan = document.createElement("section");
const judulCatatan = document.createElement("h3");
judulCatatan.textContent = "Catatan";
const textArea = document.createElement("textarea");
textArea.placeholder="Tulis catatan cepat.."
const tombolCatatan = document.createElement("button");
tombolCatatan.textContent="Simpan Catatan";
const containerCatatan = document.createElement("div");
containerCatatan.id = "daftar-catatan";

catatan.appendChild(judulCatatan);
catatan.appendChild(textArea);
catatan.appendChild(tombolCatatan);
catatan.appendChild(containerCatatan);
app.appendChild(catatan);

const sectionKutipan = document.createElement("section");
const judulKutipan = document.createElement("h3");
judulKutipan.textContent="Kutipan Hari Ini";

const isiKutipan = document.createElement("p");
isiKutipan.id="kutipan-harian";
isiKutipan.textContent="Memuat kutipan..";
sectionKutipan.appendChild(judulKutipan);
sectionKutipan.appendChild(isiKutipan);

app.appendChild(sectionKutipan)

const cuaca= document.createElement("section");
const judulCuaca = document.createElement("h3");
judulCuaca.textContent="Cuaca Terkini";
const inputKota = document.createElement("input");
inputKota.placeholder="Masukkan nama kota";
const tombolCuaca= document.createElement("button");
tombolCuaca.textContent="Cek Cuaca";
const infoCuaca= document.createElement("div");
infoCuaca.id="info-cuaca";
infoCuaca.textContent="Masukkan nama kota untuk melihat cuaca."

cuaca.appendChild(judulCuaca);
cuaca.appendChild(inputKota);
cuaca.appendChild(tombolCuaca);
cuaca.appendChild(infoCuaca);

app.appendChild(cuaca);

tombolCuaca.addEventListener("click", () => {
    const kota = inputKota.value.trim();

    if (kota===""){
        infoCuaca.textContent="Nama kota tidak boleh kosong!"
        return;
    } 
    ambilCuaca(kota);
});

semua.addEventListener("click", () => {
    renderTugas("semua");
})

selesai.addEventListener("click", () => {
    renderTugas("selesai");
})

belum.addEventListener("click", () => {
    renderTugas("belum");
})

tombol.addEventListener("click", () => {
    const namaTugas = input.value;

    if (!validasiInput(namaTugas)) return;

    tambahTugas(namaTugas);
    input.value = "";
});

tombolCatatan.addEventListener("click", () => {
    const isi = textArea.value;

    if (!validasiInput(isi)) return;

    tambahCatatan(isi);
    textArea.value="";
});

input.addEventListener("input", (e) => {
    console.log("Nilai input:", e.target.value);
});

let daftarTugas = [
    { id: 1, nama: "Belajar JavaScript", selesai: false },
    { id: 2, nama: "Olahraga Pagi", selesai: false },
];

let nextId = 3;

function hapusTugas(id){
    daftarTugas=daftarTugas.filter((t) => t.id !== id);
    renderTugas();
}

function toggleSelesai(id) {
    daftarTugas = daftarTugas.map((t) =>
        t.id === id ? {...t, selesai: !t.selesai} : t
    );
    renderTugas();
}

function renderTugas(filter = "semua") {
    const list = document.getElementById("daftar-tugas");
    list.innerHTML = "";

    const kataKunci = cariTugas.value.toLowerCase().trim();

    const tugasTersaring = daftarTugas.filter((t) => {
        if (filter === "selesai" && !t.selesai){
            return false;
        } 
        if (filter === "belum" && t.selesai){
            return false;
        } 

        if (!t.nama.toLowerCase().includes(kataKunci)){
            return false;
        }
        return true;
    });
    
    tugasTersaring.forEach((tugas)=>{
        const li = document.createElement("li");

        li.className = "tugas-item";
        li.dataset.id = tugas.id;
        li.draggable = true;

        const teksTugas = document.createElement("span");
        teksTugas.textContent = tugas.nama;

        if (tugas.selesai) {
            teksTugas.style.textDecoration = "line-through";
        }   

        li.appendChild(teksTugas);

        li.addEventListener("click", (e)=>{
            if (e.target.classList.contains("tombol-hapus")) return;
            toggleSelesai(tugas.id);
        })

        li.addEventListener("dblclick",()=>{
            const namaBaru=prompt("Edit tugas: ", tugas.nama);
            if (namaBaru===null) return;
            if (!validasiInput(namaBaru)) return;

            editTugas(tugas.id, namaBaru);
        })
        
        const tombolHapus = document.createElement("button");
        tombolHapus.textContent="Hapus";
        tombolHapus.addEventListener("click",() => hapusTugas(tugas.id));

        li.appendChild(tombolHapus);
        list.appendChild(li);
    });
    aktifkanDragDrop();
}

function simpanKeStorage(){
    localStorage.setItem("daftarTugas", JSON.stringify(daftarTugas));
    localStorage.setItem("daftarCatatan", JSON.stringify(daftarCatatan));
}

function muatDariStorage(){
    const dataTugas = localStorage.getItem("daftarTugas");
    daftarTugas = dataTugas ? JSON.parse(dataTugas) : [];

    const dataCatatan = localStorage.getItem("daftarCatatan");
    daftarCatatan= dataCatatan ? JSON.parse(dataCatatan) : [];
}

function tambahTugas(nama){
    daftarTugas.push({id: nextId++, nama, selesai:false});
    simpanKeStorage();
    renderTugas();
}

let daftarCatatan = [];
function tambahCatatan (isi){
    daftarCatatan.push({id: Date.now(), isi, tanggal: new Date().toLocaleDateString()});
    simpanKeStorage();
    renderCatatan();
}

function renderCatatan(){
    const container = document.getElementById("daftar-catatan");
    container.innerHTML="";

    daftarCatatan.forEach((catatan) => {
        const div = document.createElement("div");
        div.className = "catatan-item";
        div.innerHTML=`
            <p>${catatan.isi}</p>
            <small>${catatan.tanggal}</small>}
        `;
        
        div.addEventListener("dblclick",()=>{
            const isiBaru = prompt("Edit Catatan:", catatan.isi);
            if (isiBaru===null)return;
            if (!validasiInput(isiBaru)) return;
            editCatatan(catatan.id,isiBaru)
        })
        container.appendChild(div);
    });
    
}
function editCatatan(id, isiBaru){
    daftarCatatan = daftarCatatan.map((t) =>
        t.id === id
            ? {
                ...t,
                isi: isiBaru,
                tanggal: new Date().toLocaleDateString()
            }
            : t
    );

    simpanKeStorage();
    renderCatatan();
}

function editTugas(id, namaBaru){
    daftarTugas = daftarTugas.map((t) =>
        t.id === id 
            ? {...t, nama: namaBaru}
            :t
    );
    simpanKeStorage();
    renderTugas();
}

function validasiInput(nilai){
    nilai= nilai.trim();

    if (nilai===""){
        alert("Input tidak boleh kosong!");
        return false;
    }
    if (nilai.length>100){
        alert("Input maksimal 100 karakter!");
        return false;
    }
    return true;
}

async function ambilKutipan(){
    const elemen = document.getElementById("kutipan-harian");
    try{
        elemen.textContent="Memuat kutipan...";
        const res = await fetch("https://api.quotable.io/random");
        if(!res.ok){
            throw new Error("Gagal mengambil data");
        }
        const data = await res.json();
        elemen.textContent = `"${data.content}" — ${data.author}`;
    } catch (error) {
        elemen.textContent= "Kutipan gagal dimuat";
        console.error(error);
    }
}

async function ambilCuaca(kota) {
    const apiKey = "536c3746180d8d6c4e2141d624a1dc26";

    const url =
        `https://api.openweathermap.org/data/2.5/weather` +
        `?q=${encodeURIComponent(kota)}` +
        `&appid=${apiKey}` +
        `&units=metric` +
        `&lang=id`;

    const infoCuaca = document.getElementById("info-cuaca");

    try {
        infoCuaca.textContent = "Memuat data cuaca...";

        const res = await fetch(url);
        const data = await res.json();

        console.log("Status:", res.status);
        console.log("Response:", data);

        if (!res.ok) {
            throw {
                kode: res.status,
                pesan: data.message
            };
        }

        infoCuaca.innerHTML = `
            <p>${data.name}: ${data.main.temp} °C</p>
            <p>${data.weather[0].description}</p>
        `;

    } catch (error) {
        infoCuaca.textContent =
            `Error ${error.kode}: ${error.pesan}`;

        console.error(error);
    }
}

async function muatSemuaWidget() {
    document.getElementById("status").textContent="Memuat data...";

    await Promise.all ([ambilKutipan(), ambilCuaca("Jakarta")]);

    document.getElementById("status").textContent="Data berhasil dimuat";
} 

window.addEventListener("DOMContentLoaded", muatSemuaWidget);

function aktifkanDragDrop(){
    const items = document.querySelectorAll(".tugas-item");

    items.forEach((item)=>{

        item.draggable=true;

        item.addEventListener("dragstart", (e)=>{
            dragItem=item;
            e.dataTransfer.setData("text/plain", item.dataset.id);
            item.style.opacity = "0.5";
        });
        
        item.addEventListener("dragend", ()=>{
            item.style.opacity="1";
        });

        item.addEventListener("dragover", (e)=>{
            e.preventDefault();
        });

        item.addEventListener("drop", (e)=>{
            e.preventDefault();

            const idPindah = Number(
                e.dataTransfer.getData("text/plain")
            );

            const idTujuan = Number(item.dataset.id);

            if (idPindah === idTujuan) return;

            const indexDari = daftarTugas.findIndex(
                (tugas) => tugas.id === idPindah
            );

            const indexKe = daftarTugas.findIndex(
                (tugas) => tugas.id === idTujuan
            );

            if (indexDari === -1 || indexKe === -1) return;
            const [tugasPindah] = daftarTugas.splice(indexDari, 1);

            daftarTugas.splice(indexKe, 0, tugasPindah);

            simpanKeStorage();
            renderTugas();
        })
    })
}
function ubahTombolTema () {
    const modeAktif = document.body.classList.contains("dark-mode");

    tombolDarkMode.textContent=modeAktif
        ? "Light Mode"
        : "Dark Mode";
}

tombolDarkMode.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
    const modeAktif = document.body.classList.contains("dark-mode");
    localStorage.setItem("tema", modeAktif ? "gelap":"terang");
    ubahTombolTema();
});

window.addEventListener("DOMContentLoaded", ()=>{
    const tema = localStorage.getItem("tema");
    if(tema==="gelap"){
        document.body.classList.add("dark-mode");
    }
    ubahTombolTema();
});

cariTugas.addEventListener("input", ()=>{
    renderTugas();
});

muatDariStorage();
renderTugas();
renderCatatan();
