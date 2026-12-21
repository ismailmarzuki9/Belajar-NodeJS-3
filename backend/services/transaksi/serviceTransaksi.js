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
    const save =samapai di sini
}
const deleteTransaksi_uuid = async ()=>{

}

export default { selectAll_Trx, getTransaksi_uuid, postTransaksi, putTransaksi_uuidTrx, deleteTransaksi_uuid }