import express from "express";
import database from '../db/db.js';
import valid_hash from '../services/auth/valid-hash.js'

const router = express.Router();

router.get('/api/register/', (req, res)=>{
    console.log("aaa");
    
})

router.post('/api/register/', async (req, res)=>{
    try {
        var Datapost = {
            nama_user : req.body.nama_user,
            pass : req.body.pass
        }        
        const nama = valid(Datapost.nama_user);
        console.log("nama terverifikasi : ",nama);
        const pass =await valid_hash.HashPassword(Datapost.pass);
        Datapost ={
            nama,
            pass
        }
        console.log("Data yang di save : ",Datapost);
        const save = database.insertUser.run(Datapost);
        console.log('cek save',save);
        if(!save){
            // masih binggung
        }
        res.status(201).json({
            status : "success",
            code : 201,
            data : Datapost,
        });
        
    } catch (err) {
        res.status(500).json({
            status : "Internal server error",
            code : 500,
            message : "Terjadi kesalahan pada server"
        })
    }
})

function valid(nama_user){    
            const panjang = nama_user.length
            if (panjang > 8) {
                cek_exsisNamaUser(nama_user)
            }else{
                console.log(" Nama user harus lebih dari 8 ");
            }
            return nama_user
        }
function cek_exsisNamaUser(nama_user) {
    const cek = database.selectUser.run(nama_user);
    console.log("hasil cek exsis nama user ", cek);
    if (cek.changes===0) {
        return nama_user
    } else {
        console.log( " nama user sudah ada");
    }
    
}

export default router;