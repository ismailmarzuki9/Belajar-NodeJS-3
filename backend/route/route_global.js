import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import * as auth_controller  from '../controllers/auth_controller.js';
// import notes_controller from '../controllers/notes_controller.js';
import * as transaksi_controller from '../controllers/transaksi_controller.js';


const router = express.Router();

//auth router
router.get('/', authMiddleware, auth_controller.showReqister);
router.post('/api/register/', authMiddleware, auth_controller.postReqister);
router.post('/api/login/', auth_controller.postLogin);

// transaksi roter
route.get('/api/transaksi/', authMiddleware.transaksi_controller.getTransaksi)
route.get('/api/transaksi/:uuid_transaksi', authMiddleware, transaksi_controller.getTransaksi_uuid)
route.post('/api/transaksi/',authMiddleware, transaksi_controller.postTransaksi )
route.put('/api/transaksi/:uuid_trx', authMiddleware,)
route.delete('/api/transaksi/:uuid_trx', authMiddleware,)

export default router;
