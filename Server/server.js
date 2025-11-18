const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models'); 
const app = express();
const PORT = 5000; 

const usersRoutes = require('./routes/users.route'); 
const postsRoutes = require('./routes/posts.route'); 

app.use(cors());
app.use(express.json());


sequelize.sync()
    .then(() => {
        console.log("mysql db connect");
    })
    .catch(err =>{
        console.error("mysql db connect failed", err.message);
    });


app.use('/users', usersRoutes);
app.use('/posts', postsRoutes);

app.listen(PORT, () => {
    console.log(`server berjalan di http://localhost:${PORT}`);
});