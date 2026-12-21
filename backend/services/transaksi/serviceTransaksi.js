import db from '../db/db.js'; // karena terlalu banyak kita jadikan satu object
import AppError from '../../utils/AppError.js';
import validasiTrx from '../transaksi/validasiTransaksi.js'

const selectAll_Trx = async (data)  =>{
    const select = db.selectTrx.all(data.user.uuid);

    if(!select){
        throw new AppError('Data kosong', 402)
    }

    return {
        uuid : select.uuid,
        user_uuid : select.user_uuid,
        nama_transaksi : select.nama_transaksi,
        type : select.type,
        nominal : select.nominal,
        keterangan : select.keterangan,
        update : select.updated_at
    }
}

const getTransaksi_uuid = async

export default { selectAll_Trx, getTransaksi_uuid }