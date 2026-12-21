import db from '../db/db.js'; // karena terlalu banyak kita jadikan satu object
import authMiddleware from '../middleware/authMiddleware.js';
import AppError from '../utils/AppError.js';
import serviceTransaksi from '../services/transaksi/serviceTransaksi.js';

export const getTransaksi = async (req, res, next) =>{
    try {
        const result = await serviceTransaksi.selectAll_Trx({
            user_uuid : req.body.user_uuid
        })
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
            code: 201,
            data: result
        });
        
    } catch (error) {
        next(error)
    }
    
}

export const postTransaksi = async (req, res, next) =>{
    try {
        
    } catch (error) {
        
    }
}

export const putTransaksi_uuidTrx = async (req, res, next) =>{
    try {
        
    } catch (error) {
        
    }
}

export const deleteTransaksi_uuid = async (req, res, next) =>{
    try {
        
    } catch (error) {
        
    }
}