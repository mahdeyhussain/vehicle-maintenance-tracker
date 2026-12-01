let express = require('express');
let router = express.Router();

// connect this router to the Maintenance model
let Maintenance = require('../models/maintenance');

// only logged-in users can create, update or delete; others are sent to the login page
function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    next();
}

/* READ - GET /maintenance - list every record (public: anyone can view) */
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

/* CREATE - GET /maintenance/add - show the empty form (login required) */
router.get('/add', requireAuth, (req, res, next) => {
    res.render('maintenance/add', { title: 'Add Record' });
});

/* CREATE - POST /maintenance/add - save the new record (login required) */
router.post('/add', requireAuth, async (req, res, next) => {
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

/* UPDATE - GET /maintenance/edit/:id - show the form filled in with the record (login required) */
router.get('/edit/:id', requireAuth, async (req, res, next) => {
    try {
        // :id in the URL is available as req.params.id
        const record = await Maintenance.findById(req.params.id);
        if (!record) {
            return res.redirect('/maintenance');   // no record with that id
        }
        res.render('maintenance/edit', { title: 'Edit Record', record: record });
    }
    catch (err) {
        console.log(err);
        next(err);
    }
});

/* UPDATE - POST /maintenance/edit/:id - save the changes (login required) */
router.post('/edit/:id', requireAuth, async (req, res, next) => {
    try {
        // replace the fields of the record with this id using the submitted form values
        await Maintenance.findByIdAndUpdate(req.params.id, {
            vehicle: req.body.vehicle,
            serviceType: req.body.serviceType,
            serviceDate: req.body.serviceDate,
            mileage: req.body.mileage,
            cost: req.body.cost,
            shop: req.body.shop,
            notes: req.body.notes
        });
        res.redirect('/maintenance');
    }
    catch (err) {
        console.log(err);
        next(err);
    }
});

/* DELETE - GET /maintenance/delete/:id - remove the record, then go back to the list (login required) */
router.get('/delete/:id', requireAuth, async (req, res, next) => {
    try {
        await Maintenance.findByIdAndDelete(req.params.id);
        res.redirect('/maintenance');
    }
    catch (err) {
        console.log(err);
        next(err);
    }
});

module.exports = router;