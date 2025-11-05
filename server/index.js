require('./config/dbConnect');
const express = require('express');
const app = express();
const port = 5000;
const cors = require('cors');
const router = require('./router');

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.use(express.json());

app.use('/api', router);


app.listen(port, () => {
    console.log('server is running on port 8000');
})
