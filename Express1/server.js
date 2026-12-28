const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.get('/', (req, res) => {

    const filePath = path.join(__dirname, 'index.html');

    fs.readFile(filePath, 'utf8', (err, data) => {

        if (err) {
            return res.status(500).send('Error reading HTML file');
        }

        res.send(data);
    });

});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});