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
    console.log('bulan di repos', bulan);
    console.log('user id direpos', userUuid);
        
    const result = db.ringkasanTrx.get({
        '@user_uuid' : userUuid,
        '@bulan' : bulan
    }); 
    console.log('isi data', result);
      
    return result;
}
// const test = ringkasan ('edd0f4c7-ebcc-400a-8ae2-c31140d9ba6a','2026-12');
// const test = ringkasan ('548b256a-bdaf-4e38-8ff5-d7f3a3c860cc','2026-12');
// console.log("hasil", test);
