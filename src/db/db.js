const mongoose = require("mongoose");


function getSafeUri(uri) {
    if (!uri) return 'MONGODB_URI missing';
    return uri.replace(/(mongodb(?:\+srv)?:\/\/)([^:@\/]+):([^@]+)@/, '$1***:***@');
}

async function connectDB() {
    const rawUri = process.env.MONGODB_URI || '';
    const uri = rawUri.trim();

    console.log('Using MongoDB URI:', getSafeUri(uri));

    if (!uri) {
        throw new Error('MONGODB_URI is not set. Check your .env file.');
    }

    await mongoose.connect(uri, {
        dbName: 'learningdb',
        autoIndex: true,
    });

    console.log('connected to DB');
    console.log('Mongo database name:', mongoose.connection.db.databaseName);
    console.log('Mongo host:', mongoose.connection.host);
}


module.exports = connectDB;