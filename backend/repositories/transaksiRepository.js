import db from "../db/db.js";

export const simpan = (data) => {
  const result =  db.statementTrx_Post.run(data) ;
  return result
} 
export const cariSemua = (userUuid) =>{
    const result = db.selectTrx.all(userUuid);
    return result;
}
export const cariByUuid = (uuid, userUuid) => {
    const result = db.selectTrx_uuid.get(uuid, userUuid);
    return result;
}
export const ubah = (data) => {
    const result = db.updateTrx_uuid.run(data);
    return result;
}
export const hapus = (uuid, userUuid) => {
    const result = db.deleteTrx.run(uuid, userUuid);
    return result
}

export const ringkasan = ( userUuid, bulan ) => {    
    // const result = db.ringkasanTrx.get(userUuid, bulan);
    // const result = db.ringkasanTrx.get({
    //     user_uuid : userUuid, 
    //     bulan : bulan ?? null
    // });
     const params = {
        user_uuid: userUuid,
        bulan: bulan ?? null
    };
    console.log('PARAMETER yg di kirm', params);
    const result = db.ringkasanTrx.get(params);
    
    return result;
}
Tugas 79 no 1,2,3 mau di uji dulu

const test = ringkasan ('edd0f4c7-ebcc-400a-8ae2-c31140d9ba6a','2026-12');
console.log("hasil", test);

// route GET /ringkasan (pakai authMiddleware):
//     bulan = req.query.bulan        (boleh kosong)
//     jika bulan ada dan formatnya bukan YYYY-MM → 400
//     hasil = repository.ringkasan(req.user.uuid, bulan)
//     balas 200 { pemasukan, pengeluaran, saldo }

// repository.ringkasan(userUuid, bulan):
//     jalankan SQL: SUM debit, SUM kredit, filter user (dan bulan bila ada)

// SELECT COALESCE(SUM(
//         CASE 
//             WHEN type = 'debit' THEN nominal 
//             WHEN type = 'kredit' THEN -nominal 
//             ELSE 0 
//         END
//     ), 0) AS saldo
// FROM transaksi
// WHERE user_uuid = 'edd0f4c7-ebcc-400a-8ae2-c31140d9ba6a'
// AND strftime('%Y-%m', created_at) = '2026-12' LIMIT 100