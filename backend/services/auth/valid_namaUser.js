import db from "../../db/db.js";

function valid_namaUser(nama_user){    
            const panjang = nama_user.length
            if (panjang > 8) {
                cek_exsisNamaUser(nama_user)
            }else{
                console.log(" Nama user harus lebih dari 8 ");
                // return res.status(400).json({ status: "Bad Request", code: 400, message: "nama_user minimal 8 karakter" });
        
            }
            return nama_user
        }
function cek_exsisNamaUser (nama_user){
    const cek = db.selectUser.get(nama_user.trim());
    console.log("hasil cek exsis nama user ", cek);
    if (cek) {
        return false
    }
    return true
}

export default {valid_namaUser, cek_exsisNamaUser}