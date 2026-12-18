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
            role : req.body.role,
            pass : req.body.password
        }        
        const nama = valid(Datapost.nama_user);
        console.log("nama terverifikasi : ",nama);
        // console.log("pasword yang di dapat : ",Datapost.pass);
        const pass = await valid_hash.HashPassword(Datapost.pass);
        // console.log("hasil hash password ", pass);
        
        const uuid = crypto.randomUUID()
            console.log('uuid yg di dapat :: ',uuid);
                     
        Datapost ={
            uuid : uuid,
            nama_user : nama.trim(),
            role : Datapost.role,
            password : pass,
            // created_at : new Date().toISOString(),
            // updated_at: new Date().toISOString()
        }
        console.log("Data yang di save : ", Datapost);
        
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
        console.error('ERROR REGISTER:', err);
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
                // console.log(" Nama user harus lebih dari 8 ");
                return res.status(400).json({ status: "Bad Request", code: 400, message: "nama_user minimal 8 karakter" });
        
            }
            return nama_user
        }
function cek_exsisNamaUser (nama_user){
    const cek = database.selectUser.get(nama_user.trim());
    console.log("hasil cek exsis nama user ", cek);
    if (cek) {
        return false
    }
    return true
}


export default router;