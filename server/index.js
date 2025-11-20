const express = require('express')
const cors = require('cors');
const connectDB = require('./database');

const userModel = require('./models/users')

const app = express()
const PORT = 8000

connectDB()
app.use(express.json());
app.use(cors());

// gets the data from db
app.post('/login', async (req, res) => {
  const { usernameLogin, passwordLogin } = req.body;
  console.log('Login request:', usernameLogin, passwordLogin);

  try {
    const user = await userModel.findOne({ username: usernameLogin });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (user.password !== passwordLogin) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({ message: 'Login successful', user });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// gets data from client then inputs to db (Signup)
app.post('/', async (req, res) => {
  try {
    const {username, password} = req.body;
    console.log(username, password);
    const newUser = new userModel({ username, password });
    await newUser.save();

    res.status(201).json({ message: 'User saved to database!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save user' });
  }
});

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});