
import crypto from 'node:crypto';

import db from '../../db/db.js';
import valid_hash from '../auth/valid-hash.js'
import valid_login from '../auth/valid-login.js'
import valid from '../auth/valid_namaUser.js'
import AppError from '../../utils/AppError.js';

export const registerUser = async (data) => {

    // 1. Normalisasi nama
    const nama_user = data.nama_user.trim(); // menghapus karakter space
    // 2. Cek username sudah digunakan dan melebihi 8 karakter
    const cekNama = valid.valid_namaUser(nama_user);
                console.log("nama terverifikasi : ",cekNama);
    if (!cekNama) {
        throw new AppError('Nama user sudah digunakan', 409);
    }

    // 3. Hash password
    const passwordHash = await valid_hash.HashPassword(data.password);

    // 4. Generate UUID
    const uuid = crypto.randomUUID();

    // 5. Menentukan data user
    const dataUser = {
        uuid,
        nama_user: cekNama,
        role: data?.role || 'User',
        password: passwordHash
    };

    // 6. Simpan ke database
    const save = db.insertUser.run(dataUser);

    if (Number(save.changes) !== 1) {
        throw new AppError('Registrasi gagal', 500);
    }

    // 7. Kembalikan data yang aman
    return {
        uuid: dataUser.uuid,
        nama_user: dataUser.nama_user
    };
};

export const postLogin = async (data) => {
    // 1 cek valid_login
    const validLogin = await valid_login.cekString(
        data.nama_user,
        data.password
    )
    console.log('hasil validasi login', validLogin);

    if(!validLogin.valid){
        throw new AppError('Nama atau password bukan string', 400)
    }

    // 2 ambil nama_user di DB
    const selectUser = db.selectUser.get(data.nama_user);
    console.log(selectUser);
    if (selectUser == undefined) {
        throw new AppError('Nama atau password salah',401)
    }else{
    // 3 nama ada kita cek password dengan password yang di DB
        const cocok = await valid_hash.verifyPassword(selectUser.password, data.password);
        console.log('password',cocok);
        
        if (!cocok) {
            throw new AppError('password salah', 401)
        }
    // 4 Generated token
        const token = await valid_login.JWT_genToken(
            selectUser.uuid,
            selectUser.role
        )
        console.log("Token yang di dapat : ", token);
        if (!token) {
            throw new AppError('token gagal generated', 500)
        }
    // 5 kembalikan data-data
        return {
            uuid : selectUser.uuid,
            nama_user: selectUser.nama_user,
            role : selectUser.role,
            token : token
        }

    }
    
    
}


