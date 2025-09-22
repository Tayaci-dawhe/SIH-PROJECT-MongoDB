const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const sql = requirw('sql')


const PORT = 3000;
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serve frontend files


let tick = 0;
let totaluser = []
window.onload(()=>{
  tick = 1;
  totaluser.length = 0;
})


if(tick = 1){
  totaluser.push(toString(getUserId()))
  tick = 0;
}





//safuhwasdw
const users = [];

// Route to get user count
app.get('/api/user-count', (req, res) => {
  const totalUsers = users.length;
  res.json({ totalUsers });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});





// location
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Route to handle location POST
app.post('/location', (req, res) => {
  const { latitude, longitude } = req.body;
  //console.log(`Received coordinates: Lat=${latitude}, Lng=${longitude}`);
  res.json({ message: 'Location received successfully' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));








