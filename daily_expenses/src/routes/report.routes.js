const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/Report.Controller');
const Auth = require('../middleware/Auth.Middleware');

router.post('/report/save', Auth(['user', 'admin']), ReportController.saveReport);
router.get('/reports', Auth(['user', 'admin']), ReportController.getReport);
router.get('/reports/download', Auth(['user', 'admin']), ReportController.downloadPDF);

module.exports = router;
