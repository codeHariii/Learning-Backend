const express = require('express');
 app = express();        // creating a server using express.



 // YOU CAN ADD MULTIPLE ROUTES .


app.get('/about', (req, res) => {
    res.send('Hello World');
});                                //seading a response to the client in about route.



app.get('/home', (req, res) => {
    res.send('Hello World THIS IS HOME PAGE');
});                                //seading a response to the client in home route.


app.get('/contact', (req, res) => {
res.send('Hello World THIS IS CONTACT PAGE');
});                                //seading a response to the client in contact route.






 app.listen(3000, () => {
     console.log('Server is running on port 3000');
 });
