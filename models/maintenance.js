// Mongoose model for one vehicle maintenance record
let mongoose = require('mongoose');

// schema: the fields every record has, and their data types
let maintenanceSchema = mongoose.Schema({
    vehicle: String,       // e.g. "2015 Honda Civic"
    serviceType: String,   // e.g. "Oil Change"
    serviceDate: Date,
    mileage: Number,       // km on the odometer at the time of service
    cost: Number,          // dollars
    shop: String,          // where the work was done
    notes: String
},
{
    collection: "records"  // name of the collection in MongoDB Atlas
});

// the model is what the routes use to find, create, update and delete records
module.exports = mongoose.model('Maintenance', maintenanceSchema);