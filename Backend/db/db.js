const mongoose = require('mongoose');
const connectToDb = ()=>{
    mongoose.connect(process.env.MONGODB_URI)
    .then(console.log("connected to DB")
    // .catch(console.log("error in connecting to Db"))
    )
}
module.exports= connectToDb;