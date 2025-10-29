const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/authmongodb', {
}).then(()=>{
    console.log('MongoDB connected');
})
.catch((err)=>{
    console.log('MongoDB connection error:', err);
})

module.exports = mongoose;
