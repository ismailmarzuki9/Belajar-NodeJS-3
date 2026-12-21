
import jwt from 'jsonwebtoken';
// Mengimpor library jsonwebtoken.
// Digunakan untuk memverifikasi token JWT menggunakan jwt.verify().


const authMiddleware = (req, res, next) => {
// Membuat middleware Express.
// req  = menerima informasi request dari client.
// res  = mengirimkan response kepada client.
// next = meneruskan proses ke middleware atau controller berikutnya.

    try {
    // Memulai blok try.
    // Digunakan untuk menangani error yang mungkin terjadi
    // ketika proses verifikasi JWT.

        const authHeader = req.headers.authorization;
        // Mengambil HTTP header Authorization dari request client.
        // Contoh:
        // Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

        if (!authHeader?.startsWith('Bearer ')) {
        // Memeriksa apakah Authorization tersedia
        // dan diawali dengan tulisan "Bearer ".
        //
        // ?. = optional chaining.
        // startsWith() = memeriksa awalan sebuah string.
        //
        // Jika header tidak ada atau formatnya salah,
        // kondisi akan bernilai true.

            return res.status(401).json({
                status: 'Unauthorized',
                code: 401,
                message: 'Token tidak ditemukan'
            });
            // Mengirim HTTP 401 kepada client.
            // return menghentikan eksekusi middleware.
        }

        const token = authHeader.split(' ')[1];
        // Memisahkan Authorization berdasarkan spasi.
        //
        // Contoh:
        // "Bearer abc123"
        //
        // split(' ') menghasilkan:
        // ["Bearer", "abc123"]
        //
        // [1] mengambil elemen kedua, yaitu token JWT.

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ['HS256']
            }
        );
        // Memverifikasi token JWT.
        //
        // Parameter 1: token
        // Token yang dikirim client.
        //
        // Parameter 2: JWT_SECRET
        // Secret yang digunakan server untuk memverifikasi signature.
        //
        // Parameter 3: options
        // Membatasi algoritma yang diterima hanya HS256.
        //
        // Jika token tidak valid atau kedaluwarsa,
        // jwt.verify() akan menghasilkan error.

        req.user = decoded;
        // Menyimpan informasi hasil verifikasi JWT
        // ke dalam object request.
        //
        // Contoh:
        // req.user.uuid
        // req.user.role
        console.log("uuid user dari auth ::>", req.user.uuid);
        
        // Informasi ini bisa digunakan controller berikutnya.

        next();
        // Melanjutkan proses ke middleware atau controller berikutnya.
        // Artinya token berhasil diverifikasi.

    } catch (err) {
    // Menangkap error yang terjadi dalam blok try.
    // Contohnya:
    // TokenExpiredError
    // JsonWebTokenError
    // NotBeforeError

        return res.status(401).json({
            status: 'Unauthorized',
            code: 401,
            message: 'Token tidak valid atau sudah kedaluwarsa'
        });
        // Mengirim response HTTP 401 jika verifikasi gagal.
    }
};

export default authMiddleware;
// Mengekspor middleware agar bisa digunakan
// oleh router atau file JavaScript lainnya.
