const express = require('express');
 app = express();        // creating a server using express.


app.get('/about', (req, res) => {
    res.send('Hello World');
});                                //seading a response to the client in about route.



 app.listen(3000, () => {
     console.log('Server is running on port 3000');
 });
