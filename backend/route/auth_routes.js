import express from "express";
import database from '../db/db.js';
import valid_hash from '../services/auth/valid-hash.js'
import valid_login from '../services/auth/valid-login.js'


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
            role : Datapost?.role || 'User',
            password : pass,
            // created_at : new Date().toISOString(),
            // updated_at: new Date().toISOString()
        }
        // console.log("Data yang di save : ", Datapost);
        
        const save = database.insertUser.run(Datapost);
        console.log('cek save',save);
        if(!save){
            // masih binggung
        }
        res.status(201).json({
            status : "success",
            code : 201,
            data : {
                uuid :Datapost.uuid,
                nama_user : Datapost.nama_user
            }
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


// post login
router.post('/api/login/', async (req, res) => {
    try {
        const validasiLogin = await valid_login.cekString(
            req.body.nama_user,
            req.body.password
        )
        console.log('hasil valid',validasiLogin);
        if (!validasiLogin.valid) {
        return res.status(400).json({ 
            status: "Bad Request", 
            code: 400, 
            message: "Nama atau password bukan string" 
        });
        } else {
            const Selet_user = database.selectUser.get(req.body.nama_user)
            console.log("data select :", Selet_user);
            if (Selet_user == undefined) {
                return res.status(401).json({
                    status: "Bad Request", 
                    code: 401, 
                    message: "Nama atau password salah"
                })
            } else{
                    // verifikasi password berhasil diverifikasi
                    const cocok = await valid_hash.verifyPassword(Selet_user.password, req.body.password)
                    console.log('password',cocok);
                    
                    if (!cocok) {
                         return res.status(401).json({
                            status: "Bad Request", 
                            code: 401, 
                            message: "Nama atau password salah"
                        })
                    }

                    //Generated token
                    const tokent =  await valid_login.JWT_genToken(
                        Selet_user.uuid,
                        Selet_user.role
                    )
                    console.log("Token yang di dapat : ", tokent);

                    if (!tokent) {
                        res.status(500).json({
                            status: "Bad Request", 
                            code: 500, 
                            message: "token gagal generated"
                        })
                    }else{
                        res.status(200).json({
                            status: 'success',
                            code: 200,
                            data: {
                                    uuid: Selet_user.uuid,
                                    nama_user: Selet_user.nama_user,
                                    role: Selet_user.role,
                                    token: tokent
                                }
                        })
                    }
                
                // const JWT_SECRET = process.env.JWT_SECRET;
                // console.log("Nilai JWT_SECRET ",JWT_SECRET); 
            }        
        }    
    } catch (error) {
        return  res.status(500).json({
                            status: "Bad Request", 
                            code: 500, 
                            message: error
                        })
    }
})


export default router;