const mongoose = require('mongoose')
async function ConnectToMongoDB(URL) {
    try {
        await mongoose.connect(URL);
        console.log("Connected To MongoDB");
    }
    catch(err){
        console.log("err",err);
        
    }
}
module.exports = { ConnectToMongoDB }