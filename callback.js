// Apa itu callback?
// Callback adalah proses memanggil function lain di dalam function yang sedang berjalan. 
// Callback biasanya digunakan untuk menangani operasi asinkron, seperti membaca file, melakukan permintaan jaringan, atau menjalankan timer.
// Sifatnya asynchronous, jadi dia bisa jalan duluan tanpa harus nunggu code yang lain selesai
// Contoh callback

function ambilData(callback, errorCallback) {
    setTimeout(() => {
        const sukses = true

        if (sukses) {
            callback("Data berhasil diambil")
        } else {
            errorCallback("Gagal mengambil data")
        }
    },3000)
}

function sukses(data) {
    console.log(`Sukses: ${data}`)
}

function error(error) {
    console.log(`Error: ${error}`)
}

ambilData(sukses, error);

// Contoh Real Case Callback
function getUser(callback, errorCallback) {
    fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((res)=> res.json())
    .then((data)=> callback(data))
    .catch((err)=> errorCallback(err))
}

function tampilkanUser(data) {
    console.log(`Nama User: ${data.name}`)
    console.log(`Email User: ${data.email}`)
    console.log(`Nomor User: ${data.phone}`)
}

function handleError() {
    console.log(`ErrorBos: ${error}`)
}

getUser(tampilkanUser, handleError)