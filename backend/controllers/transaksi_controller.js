import db from '../db/db.js'; // karena terlalu banyak kita jadikan satu object
import authMiddleware from '../middleware/authMiddleware.js';
import serviceTransaksi from '../services/transaksi/serviceTransaksi.js';

export const getTransaksi = async (req, res, next) =>{
    try {
        const result = await serviceTransaksi.selectAll_Trx({
            user_uuid : req.user.uuid
        })
        // console.log('res', result);
        
        return res.status(200).json({
            status : "succes",
            code : 200,
            data : result
        })
        
    } catch (error) {
        next(error);
    }
}

export const getTransaksi_uuid = async (req, res, next) =>{
    try {
        // 1. ambil uuid dari url pakai params
        const Get_uuid_transaksi = req.params.uuid_transaksi;

        const result = await serviceTransaksi.getTransaksi_uuid({
            uuid_transaksi : Get_uuid_transaksi,
            uuid_user : req.user.uuid // ini dari Header atau di postman tab headers key = Authorization value = bearer notoken
    })
    return res.status(201).json({
            status: 'success',
            code: 200,
            data: result
        });
        
    } catch (error) {
        next(error)
    }
    
}

export const postTransaksi = async (req, res, next) =>{
    try {
        const data_body = req.body;
        const dataUser_uuid = req.user.uuid ; // karena ini dari head bukan dari body namun di gunkan untuk simpan data
        const result = await serviceTransaksi.postTransaksi({
            data_body, 
            dataUser_uuid  // bentuk ringkas karena nama variabel sama
        })

        return res.status(200).json({
            status: 'success',
            code: 200,
            data: result
        })
    } catch (error) {
        next(error)
    }
}

export const putTransaksi_uuidTrx = async (req, res, next) =>{
    try {
        const data_body = req.body;
        const dataUser_uuid = req.user.uuid;
        const uuid_Params = req.params.uuid_trx;
        console.log('di cotroller put data :',data_body);
        console.log('di cotroller put data :',dataUser_uuid);
        console.log('di cotroller put data :', uuid_Params);
        
        const result = await serviceTransaksi.putTransaksi_uuidTrx({ // hapus tanda {} agar di kirm dalam  satu objct atau tetap gunkan {} namun di service di gunakan juga agar sama-sama di kirim dalam object yang terpisah
            data_body,
            dataUser_uuid,
            uuid_Params
        })

        return res.status(200).json({
            status: 'success',
            code: 200,
            data: result
        })

    } catch (error) {
        console.error('ERROR INSERT:', error);
        next(error)
    }
}

export const deleteTransaksi_uuid = async (req, res, next) =>{
    try {
        const uuid_Params = req.params.uuid_trx;
        const dataUser_uuid = req.user.uuid;
        const result = await serviceTransaksi.deleteTransaksi_uuid(uuid_Params, dataUser_uuid);

        return res.status(204).json({
            status: 'success',
            code: 204,
            data: result
        })
        
    } catch (error) {
        next(error)
    }
}

export const getRingkasan = async (req, res, next) => {
    try {
        const user_uuid = req.user.uuid;
        const { bulan } = req.query; // selaian menggunkan params untuk mendapatkaan bulan dari URL kita juga bisa menggunkan req.query 
        const result = await serviceTransaksi.getRingkasan({
            user_uuid,
            bulan
        })
        console.log('hasil di contrroler>>', result);
        
        return res.status(200).json({
            status: 'success',
            code: 200,
            data: result
        })

    } catch (error) {
        next(error)
    }
}