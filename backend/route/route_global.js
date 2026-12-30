import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import * as auth_controller  from '../controllers/auth_controller.js';
// import notes_controller from '../controllers/notes_controller.js';
import * as transaksi_controller from '../controllers/transaksi_controller.js';


const router = express.Router();

//auth router
router.get('/', authMiddleware, auth_controller.showReqister);
router.post('/api/register/', auth_controller.postReqister);
router.post('/api/login/', auth_controller.postLogin);

// transaksi roter
router.get('/api/transaksi/', authMiddleware, transaksi_controller.getTransaksi)
router.get('/api/transaksi/ringkasan', authMiddleware, transaksi_controller.getRingkasan);
router.get('/api/transaksi/:uuid_transaksi', authMiddleware, transaksi_controller.getTransaksi_uuid)
router.post('/api/transaksi/',authMiddleware, transaksi_controller.postTransaksi )
router.put('/api/transaksi/:uuid_trx', authMiddleware, transaksi_controller.putTransaksi_uuidTrx)
router.delete('/api/transaksi/:uuid_trx', authMiddleware, transaksi_controller.deleteTransaksi_uuid)

export default router;
