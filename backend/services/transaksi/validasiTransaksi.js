// ===========S_Validasi data Post dan Put
export const validasiDataTrx = (body) =>{
        var nama_transaksi = body.data_body.nama_transaksi;
        // console.log('nama trx d validasi ', nama_transaksi);
        
        if (typeof nama_transaksi !== 'string' || nama_transaksi.trim() === "") {
            return { error : " nama_transaksi wajib berupa teks tidak kosong"}
        }

        const type = body?.data_body.type;
        if (type !== 'debit' && type !== 'kredit') {
            return { error : " type harus 'debit' atau 'kredit' "}
        }

        const nominal = body?.data_body.nominal; 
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

export default validasiDataTrx;
// ===========E_Validasi data Post dan Put