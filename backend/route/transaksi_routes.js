import express, { json } from 'express';
// import { db, selectTrx, statementTrx_Post, selectTrx_uuid } from '../db/db.js'; // karena terlalu banyak kita jadikan satu object
import database from '../db/db.js'; // karena terlalu banyak kita jadikan satu object
import authMiddleware from '../middleware/authMiddleware.js';
import AppError from '../utils/AppError.js';

const route = express.Router();

console.log(database.db);

// ============================================ GetAll
route.get('/api/transaksi/', authMiddleware, (req, res, next) =>{
    try {
        const getData = database.selectTrx.all(req.user.uuid);
        console.log(getData);
        // const data = JSON.stringify(getData);
        if (!getData) {
            
        }
        res.status(200).json({
            status : "success",
            code : 200,
            data : getData
        })

    } catch (error) {
        // res.status(500).json({
        //     status : "Internal server error",
        //     code : 500,
        //     message : "Data tidak di temukan get1"
        // })
        next(error)
    }
    
});

// ============================================ Get_UUID
route.get('/api/transaksi/:uuid_transaksi', authMiddleware, (req,res)=>{
    try {
        // 1. ambil uuid dari url pakai params
        const Get_uuid_transaksi = req.params.uuid_transaksi;
        console.log('UUid transaksi : ',Get_uuid_transaksi);
        // const getData = database.selectTrx_uuid.get(Get_uuid_user);
        const getData = database.selectTrx_uuid.get(Get_uuid_transaksi, req.user.uuid); // req.user.uuid ini dari header atau di postman tab header yang pakai beare tokent user
        // console.log('get transaksi berdasarkan uuid',getData);
        // const data = JSON.stringify(getData);
        if (!getData) {
                return res.status(404).json({
                status : "Not Found",
                code : 404,
                message : "Data tidak ada"
            })
        }
        res.status(200).json({
            status : "success",
            code : 200,
            data : getData
        })

    } catch (error) {
        res.status(500).json({
            status : "Internal server error",
            code : 500,
            // message : message.error
            message : "Terjadi kesalahan pada server"
        })
    }
    
});

// ===========S_Validasi data Post dan Put
    const validasiDataTrx = (body) =>{
        var nama_transaksi = body?.nama_transaksi;

        if (typeof nama_transaksi !== "string" || nama_transaksi.trim() === "") {
            return { error : " nama_transaksi wajib berupa teks tidak kosong"}
        }

        const type = body?.type;
        if (type !== 'debit' && type !== 'kredit') {
            return { error : " type harus 'debit' atau 'kredit' "}
        }

        const nominal = body?.nominal; 
        // console.log(Number.isInteger(nominal)); // memeriksa apakah suatu nilai merupakan bilangan bulat (integer)
        if(!Number.isInteger(nominal) || nominal <= 10){
            return {error : "nominal harus bilangan bulat lebih dari 10"}
        }

        const keterangan = 
            typeof body?.keterangan === "string" ? body.keterangan.trim() : "";

        return {
            data : {nama_transaksi: nama_transaksi.trim(), type, nominal, keterangan}
        }
    }
// ===========E_Validasi data Post dan Put

// ============================================ Post
route.post('/api/transaksi/', authMiddleware, (req, res)=>{
    try {
        const {error, data} = validasiDataTrx(req.body);
        if (error) {
            return res.status(400).json({ status : "Bad Request", code : 400, message:error})
        }
        
        const Datapost = {
            uuid : crypto.randomUUID(),
            // user_uuid : req.body?.user_uuid ?? null,
            user_uuid : req.user.uuid,
            ...data
        }
        database.statementTrx_Post.run(Datapost);
        // console.log('hasil data Post :',PostData.changes==1);
        res.status(201).json({
            status : "success",
            code : 201,
            data : Datapost,
        });
        
    } catch (err) {
        console.error('ERROR POST:', err);
        res.status(500).json({
            status : "Internal server error",
            code : 500,
            message : "Terjadi kesalahan pada server"
        })
    }
})


//=====================Put=====================
route.put('/api/transaksi/:uuid_trx', authMiddleware, (req,res)=>{
    try {
        console.log("PUT masuk")
        const { error, data } = validasiDataTrx(req.body);
        if (error) {
            return res.status(400).json({ status: "Bad Request", code: 400, message:error})
        }

        const dataPut ={ 
                        uuid : req.params.uuid_trx, 
                        user_uuid: req.user.uuid, 
                        ...data
                    }
        const hasil = database.updateTrx_uuid.run(dataPut);
        console.log("hasil update", hasil);
        
        if (hasil.changes === 0) {
            const ada = database.selectTrx_uuid.get(req.params.uuid, req.user.uuid);
            if (!ada) {
                return res.status(404).json({ status: "Not Found", code: 404, message: "Data tidak ada" });
            }
            return res.status(409).json({
                status: "success", 
                code: 409,
                message: "Tidak ada perubahan data", 
                data: ada
            });
        }
        console.log("PUT selesai")
        res.status(200).json({
            status : "success",
            code : 200,
            data: dataPut
        })
    } catch (err) {
        console.error('ERROR INSERT:', err);
        return res.status(500).json({
            status : "Internal server error",
            code : 500,
            message : "Terjadi kesalahan pada server"
        });
    }
})

// ==================Delete====================
route.delete('/api/transaksi/:uuid_trx', authMiddleware, (req, res)=>{
    try {
        const get_uuid_trx = req.params.uuid_trx;
        console.log(get_uuid_trx);
        
        const deleteTrx = database.deleteTrx.run(get_uuid_trx, req.user.uuid);
        if (deleteTrx.changes === 0) {
            return res.status(404).json({
                status : "Not Found",
                code : 404,
                message : " Data yang di hapus tidak ada"
            })   
        }
        console.log("data di hapus", deleteTrx.changes);
        
        res.status(204).end()
    } catch (error) {
        return res.status(500).json({
                status : "Bad request",
                code : 500,
                // message : message.error
                message : "Terjadi kesalahan pada server"
                
            })
    }
    
})

export default route;