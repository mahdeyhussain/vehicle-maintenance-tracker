let express = require('express');
let router = express.Router();

// connect this router to the Maintenance model
let Maintenance = require('../models/maintenance');

/* READ - GET /maintenance - list every record */
router.get('/', async (req, res, next) => {
    try {
        // find() with no filter returns every document; sort newest service date first
        const recordList = await Maintenance.find().sort({ serviceDate: -1 });
        res.render('maintenance/list', {
            title: 'Service Records',
            recordList: recordList
        });
    }
    catch (err) {
        console.log(err);
        next(err);   // send the error to the error handler in config/app.js
    }
});

/* CREATE - GET /maintenance/add - show the empty form */
router.get('/add', (req, res, next) => {
    res.render('maintenance/add', { title: 'Add Record' });
});

/* CREATE - POST /maintenance/add - save the new record */
router.post('/add', async (req, res, next) => {
    try {
        // build a new document from the form fields (req.body comes from express.urlencoded in app.js)
        let newRecord = new Maintenance({
            vehicle: req.body.vehicle,
            serviceType: req.body.serviceType,
            serviceDate: req.body.serviceDate,
            mileage: req.body.mileage,
            cost: req.body.cost,
            shop: req.body.shop,
            notes: req.body.notes
        });
        await newRecord.save();          // insert it into the records collection
        res.redirect('/maintenance');    // go back to the list
    }
    catch (err) {
        console.log(err);
        next(err);
    }
});

/* UPDATE */

/* DELETE */

module.exports = router;