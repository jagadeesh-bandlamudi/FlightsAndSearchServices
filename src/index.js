const express = require('express');
const{ PORT } = require('./config/serverConfig');
const setupANdStartServer = async () => {
    const app = express();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

setupANdStartServer();