// import db from '../../db/db.js'; // karena terlalu banyak kita jadikan satu object
import AppError from '../../utils/AppError.js';
import * as validasiTrx from '../../services/transaksi/validasiTransaksi.js';
import * as transaksiRepository from '../../repositories/transaksiRepository.js'


const selectAll_Trx = (data)  =>{
    // const select = db.selectTrx.all(data.user_uuid);
    const select = transaksiRepository.cariSemua(data.user_uuid);
    console.log(select);
    
    if(!select){
        throw new AppError('Data kosong', 402)
    }
    
    // const result = select.map(({ id, ...rest }) => rest);
    // Mengkecualikan id 
    //dengan cara kerja :
    //id : mengambil kolom ID agar tidak disertakan.
    //...rest : mengambil seluruh properti lainnya.
    //return rest : mengembalikan data tanpa ID.


    const result = select.map(({ uuid, type, nama_transaksi, nominal, keterangan})=>({
         uuid, 
         type,
         nama_transaksi,
         nominal,
         keterangan
    }));
    // mengembalikan dengan kolom2 yang di pilih misal hanya kolom uuid, nama_transaksi, nominal
    // console.log("isi Select", select);

    return result;

}

const getTransaksi_uuid = (data) =>{
    // const select = db.selectTrx_uuid.get(data.uuid_transaksi, data.uuid_user);
    const select = transaksiRepository.cariByUuid(data.uuid_transaksi, data.uuid_user);
    if (!select) {
        throw new AppError("Data tidak ada", 404)
    }
    const result = select.map(({ uuid, type, nama_transaksi, nominal, keterangan})=>({
         uuid, 
         type,
         nama_transaksi,
         nominal,
         keterangan
    }));
    return result;
}

const postTransaksi = ({data_body, dataUser_uuid, uuid_Params }) => {
    const { error, data } = validasiTrx.validasiDataTrx(data_body)
    if (error) {
        throw new AppError(error,400)
    }
    const Datapost ={
        uuid : crypto.randomUUID(),
        ...data,
        user_uuid : dataUser_uuid
    }
    // const save = db.statementTrx_Post.run(Datapost);
    const save = transaksiRepository.simpan(Datapost);
    if (save.changes === 0) {
        throw new AppError("Tidak bisa di Save", 500);
    }
    return Datapost;
}

const putTransaksi_uuidTrx = ({data_body, dataUser_uuid, uuid_Params})=>{
    const { error, data } = validasiTrx.validasiDataTrx(data_body)
    if (error) {
        throw new AppError(error,400)
    }
    const Dataput ={
        uuid : uuid_Params,
        user_uuid : dataUser_uuid,
        ...data
    }
    console.log('data yangakan di save', Dataput);
    
    // const save = db.updateTrx_uuid.run(Dataput);
    const save = transaksiRepository.ubah(Dataput);
    console.log('hasil edit',save);

    if (save.changes === 0) {
        // cek perubahan 
        const ada = db.selectTrx_uuid.get(uuid_Params, dataUser_uuid);
        console.log("data yang di rubah ada", ada);
        throw new AppError('Tidak ada perubahan data', 404)
    }

    return save
    
}
const deleteTransaksi_uuid =  (uuid_Params, dataUser_uuid)=>{
    // const delete_trx = db.deleteTrx.run(uuid_Params, dataUser_uuid);
    const delete_trx = transaksiRepository.hapus(uuid_Params, dataUser_uuid);
    if (delete_trx.changes === 0) {
        throw new AppError('Data yang di hapus tidak ada', 404);
    }
    console.log("data di hapus", delete_trx.changes);

    return true;
}

const getRingkasan = ( {user_uuid, bulan } ) => {
    console.log('user_uuid di service ::', user_uuid);
    console.log('bulan     di service ::', bulan);
    
    // Validasi format bulan YYYY-MM
    const regexBulan = /^\d{4}-(0[1-9]|1[0-2])$/
    console.log("isi rageBulan run function test diservice  :", regexBulan.test(bulan));

    if ( bulan = '' || bulan != undefined) {
        if (typeof bulan != 'string' || !regexBulan.test(bulan)) {
             throw new AppError(
                "Format bulan tidak valid. Gunakan YYYY-MM, contoh: 2026-12",
                400
            );
        }
    }
    bulan = bulan ?? null;
    // http://localhost:8000/api/transaksi/ringkasan?bulan=2026-12
    const result = transaksiRepository.ringkasan(user_uuid, bulan);
    if (!result) {
        throw new AppError("Data yang di cari tidak ada", 404);     
    }
    return result;
}
export default { selectAll_Trx, getTransaksi_uuid, postTransaksi, putTransaksi_uuidTrx, deleteTransaksi_uuid, getRingkasan }