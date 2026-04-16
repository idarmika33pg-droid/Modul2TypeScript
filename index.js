"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let nama = "Agus";
let umur = 17;
let aktif = true;
console.log(nama, umur, aktif);
function login(username, password) {
    return username === "admin" && password === "admin";
}
console.log(login("admin", "admin"));
const user = {
    id: 1,
    nama: "Sinta",
    role: "admin"
};
const buku1 = {
    id: 1,
    judul: "Belajar Backend"
};
console.log(buku1);
const siswa1 = {
    id: 16,
    nama: "Yuki",
    kelas: "XIPG1"
};
console.log(siswa1);
// Tugas 2 //
function hitungUmur(tahunLahir) {
    const tahunSekarang = new Number(2026);
    return 2026 - 2008;
}
console.log(hitungUmur(2008));
//# sourceMappingURL=index.js.map