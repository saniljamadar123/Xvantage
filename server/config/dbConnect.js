const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/Xvantage').then(() => {
    console.log('mongo DB connected successfully!');
}).catch((error) => {
    console.log('connection error', error);
})
