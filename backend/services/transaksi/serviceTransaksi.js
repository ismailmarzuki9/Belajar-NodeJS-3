import db from '../../db/db.js'; // karena terlalu banyak kita jadikan satu object
import AppError from '../../utils/AppError.js';
import * as validasiTrx from '../../services/transaksi/validasiTransaksi.js';


const selectAll_Trx = async (data)  =>{
    const select = db.selectTrx.all(data.user_uuid);
    console.log(select);
    
    if(!select){
        throw new AppError('Data kosong', 402)
    }

    return select bagaiman carahanya mengembalikan kolom yang di pilih tidak semua kolom ,misal id tidak prerlu di bawa 
}

const getTransaksi_uuid = async (data) =>{
    const select = db.selectTrx_uuid.get(data.uuid_transaksi, data.uuid_user);
    if (!select) {
        throw new AppError("Data tidak ada", 404)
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

const postTransaksi = async ({data_body, dataUser_uuid}) => {
    const { error, data } = validasiTrx(data_body)
    if (error) {
        throw new AppError("Bad request",400)
    }
    const Datapost ={
        uuid : crypto.randomUUID(),
        ...data,
        user_uuid : dataUser_uuid
    }
    const save = db.statementTrx_Post.run(Datapost);
    if (!save) {
        throw new AppError("Terjadi kesalahan pada server", 500);
    }
    return Datapost;
}

const putTransaksi_uuidTrx = async (data_body, dataUser_uuid, uuid_Params)=>{
    const { error, data } = validasiTrx(data_body)
    if (error) {
        throw new AppError("Bad request",400)
    }
    const Dataput ={
        uuid : uuid_Params,
        user_uuid : dataUser_uuid,
        ...data
    }
    const save = db.updateTrx_uuid.run(Dataput);
    console.log(save);

    if (!save) {
        // cek perubahan 
        const ada = db.selectTrx_uuid.get(uuid_Params, dataUser_uuid);
        console.log("data yang di rubah ada", ada);
        throw new AppError('Tidak ada perubahan data', 404)
    }

    return save
    
}
const deleteTransaksi_uuid = async (uuid_Params, dataUser_uuid)=>{
    const delete_trx = db.deleteTrx.run(uuid_Params, dataUser_uuid);
    if (!delete_trx) {
        throw new AppError('Data yang di hapus tidak ada', 404);
    }
    console.log("data di hapus", delete_trx.changes);

    return end()
}

export default { selectAll_Trx, getTransaksi_uuid, postTransaksi, putTransaksi_uuidTrx, deleteTransaksi_uuid }