const express = require('express');
//const cors = require("cors");
const bodyParser = require('body-parser');
const empRoutes = require('./Routes/empRoutes');

const app = express();
app.use(bodyParser.json());

app.use("/api/employees",empRoutes);

app.listen(5000,()=>{
    console.log("Server is Running on localhost :5000");
});