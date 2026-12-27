import { simpanToken, ambilToken, hapusToken, tampilkanLogin, tampilkanAplikasi } from "./auth";
import { getTransaksi } from '../../transaksi.js';

const formLogin = document.getElementById('formLogin');
const pesanLogin = document.getElementById('pesanLogin');
const tombolLogout = document.getElementById('logout');

formLogin.addEventListener('submit', async (event)=>{
    event.preventDefault(); // mencegah halam reload
    try {
        // ambil value dari inputan
        const nama_user = document.getElementById('nama_user').value.trim();
        const password = document.getElementById('password').value;
        console.log(password);
        
        const response = await fetch('/api/login', {
            method : 'POST',
            headers: { 'Content-Type' : 'application/json'},
            body: JSON.stringify({nama_user,password})
        });
        // console.log(response);
        
        const body = await response.json();
        if (!response.ok) {
            throw new Error(body.message || 'Gagal login');
        }
        simpanToken(body.data.token);
        pesanLogin.textContent = '';
        formLogin.reset();
        tampilkanAplikasi();
        await getTransaksi();

    } catch (error) {
        pesanLogin.textContent = error.message;
    }
})

tombolLogout.addEventListener('click', () => {
    hapusToken();
    tampilkanLogin();
});

// saat halaman dibuka
if ( ambilToken){
    tampilkanAplikasi();
    getTransaksi()
}else {
    tampilkanLogin();
}
