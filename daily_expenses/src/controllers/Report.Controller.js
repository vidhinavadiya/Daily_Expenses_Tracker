const ReportService = require('../services/report.service');
const ReportRepository = require('../repositories/report.repository');
const PDFDocument = require('pdfkit');

class ReportController {
  //save report
  static async saveReport(req, res) {
    try {
      const { type, year, month } = req.body;
      const userId = req.user.id;
      const report = await ReportService.saveReport(userId, type, year, month);
      return res.status(201).json({
        success: true,
        message: 'Report saved successfully',
        Reports: report
      });
    } catch (err) {
      console.log(err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }
//testing URL
//localhost:3000/api/reports?type=monthly&year=2026&month=1  --GET--monthly
//localhost:3000/api/reports?type=yearly&year=2026  -- GET --yearly
static async getReport(req, res) {
  try {
    const { type, year, month } = req.query;
    const userId = req.user.id;
    if (!type || (type !== 'monthly' && type !== 'yearly')) {
      return res.status(400).json({ success: false, error: 'Valid report type is required (monthly/yearly)' });
    }
    if (type === 'monthly' && (month === undefined || month === '')) {
      return res.status(400).json({ success: false, error: 'Month is required for monthly reports' });
    }
    if (year === undefined || year === '') {
      return res.status(400).json({ success: false, error: 'Year is required' });
    }
    const reports = await ReportRepository.findByUserAndType(
      userId,
      type,
      parseInt(year),
      month ? parseInt(month) : null
    );
    const plainReports = reports.map(r => r.toJSON());
    return res.status(200).json({
      success: true,
      message: 'Reports fetched successfully',
      reports: plainReports
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, error: err.message });
  }
}

//http://localhost:3000/api/reports/download?type=monthly&year=2026&month=1   -- GET--monthly
// http://localhost:3000/api/reports/download?type=yearly&year=2026    --GET--yearly

//download report pdf
static async downloadPDF(req, res) {
  try {
    let { type, year, month } = req.query;
    type = type?.trim();  //trim() JavaScript string method hai. Ye string ke starting aur ending se extra spaces aur invisible characters remove karta hai
    year = year?.trim();
    month = month?.trim();  //trim() = string ke start aur end ke extra spaces / newlines hata deta hai → safe & clean input / output

    const userId = req.user.id;
    //validation
    if (!type || (type !== 'monthly' && type !== 'yearly')) {
      return res.status(400).json({ success: false, error: 'Valid report type is required' });
    }

    if (type === 'monthly' && (!month || month === '')) {
      return res.status(400).json({ success: false, error: 'Month is required for monthly reports' });
    }

    if (!year || year === '') {
      return res.status(400).json({ success: false, error: 'Year is required.' });
    }

    //fetch report
    const reports = await ReportRepository.findByUserAndType(
      userId,
      type,
      parseInt(year),
      month ? parseInt(month) : null
    );
    if (!reports || reports.length === 0) {
      return res.status(404).json({ success: false, error: 'no report found'});
    }
    const report = reports[0].toJSON();
    //set response headers for pdf download
    res.setHeader('content-type', 'application/pdf');
    // res.setHeader('Content-Disposition', `attachment; filename=report-${type}-${year}${month ? '_' + month : ''}.pdf`);
    const fileName = `report-${type}-${year}${month ? '_' + month : ''}.pdf`;
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

    //create pdf
    const doc = new PDFDocument({ margin: 50 });
    doc.pipe(res); //pipe() ek Node.js stream concept hai
    //PDF title
    doc.fontSize(18).text('Daily Expense Tracker - Report', { align: 'center' });
    doc.moveDown(); //one line ka grap
    //user info
    doc.fontSize(12).text(`User Name: ${report.user.username}`);
    doc.text(`Report Type: ${type}`);
    doc.text(`period: ${type === 'monthly' ? month + '/' + year : year}`);
    doc.moveDown();
    //report summary
    doc.fontSize(14).text('Summary', { underline: true, align: 'center' });
    doc.moveDown(0.5);

    doc.fontSize(12).text(`Total Income :  ${report.totalIncome}`);
    doc.text(`Total Expense :  ${report.totalExpense}`);
    doc.text(`Balance :  ${report.balance}`);
    doc.moveDown(2);

    doc.fontSize(10).text(`Generated On: ${new Date(). toLocaleDateString()}`, { align: 'right'});
    doc.end();
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, error: err.message});
  }
}


// static async downloadPDF(req, res) {
//   try {
//     let { type, year, month } = req.query;
//     type = type?.trim();
//     year = year?.trim();
//     month = month?.trim();

//     const userId = req.user.id;

//     // Validation
//     if (!type || (type !== 'monthly' && type !== 'yearly')) {
//       return res.status(400).json({ success: false, error: 'Valid report type is required' });
//     }
//     if (type === 'monthly' && (!month || month === '')) {
//       return res.status(400).json({ success: false, error: 'Month is required for monthly reports' });
//     }
//     if (!year || year === '') {
//       return res.status(400).json({ success: false, error: 'Year is required.' });
//     }

//     // Fetch report
//     const reports = await ReportRepository.findByUserAndType(
//       userId,
//       type,
//       parseInt(year),
//       month ? parseInt(month) : null
//     );
//     if (!reports || reports.length === 0) {
//       return res.status(404).json({ success: false, error: 'No report found' });
//     }
//     const report = reports[0].toJSON();

//     // Set headers
//     res.setHeader('Content-Type', 'application/pdf');
//     const fileName = `report-${type}-${year}${month ? '_' + month : ''}.pdf`;
//     res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

//     // Create PDF
//     const doc = new PDFDocument({ size: 'A4', margin: 50 });
//     doc.pipe(res);

//     // ------------------- HEADER -------------------
//     doc
//       .rect(0, 0, doc.page.width, 80)
//       .fill('#4CAF50'); // green header
//     doc
//       .fillColor('#ffffff')
//       .fontSize(24)
//       .font('Helvetica-Bold')
//       .text('Daily Expense Tracker', 50, 30, { align: 'left' });
//     doc
//       .fontSize(12)
//       .text('Financial Report', 50, 60, { align: 'left' });
    
//     doc.moveDown(2);

//     // ------------------- USER INFO -------------------
//     doc.fillColor('#000000');
//     doc.fontSize(12).font('Helvetica-Bold').text('User Info:', { underline: true });
//     doc.moveDown(0.5);
//     doc.font('Helvetica').text(`Name       : ${report.user.username}`);
//     doc.text(`Report Type: ${type}`);
//     doc.text(`Period     : ${type === 'monthly' ? month + '/' + year : year}`);
//     doc.moveDown();

//     // ------------------- SUMMARY -------------------
//     doc.fontSize(14).font('Helvetica-Bold').text('Summary', { underline: true, align: 'center' });
//     doc.moveDown(0.5);

//     // Draw table-like summary
//     doc.fontSize(12);
//     doc.fillColor('#4CAF50').text(`Total Income  : ₹ ${report.totalIncome}`, { continued: false });
//     doc.fillColor('#F44336').text(`Total Expense : ₹ ${report.totalExpense}`);
//     doc.fillColor('#0000FF').text(`Balance       : ₹ ${report.balance}`);
//     doc.moveDown(2);

//     // ------------------- FOOTER -------------------
//     doc.fontSize(10).fillColor('gray')
//       .text(`Generated On: ${new Date().toLocaleString()}`, 50, doc.page.height - 50, { align: 'right' });

//     doc.end();
//   } catch (err) {
//     console.log(err);
//     return res.status(500).json({ success: false, error: err.message });
//   }
// }

}

module.exports = ReportController;
