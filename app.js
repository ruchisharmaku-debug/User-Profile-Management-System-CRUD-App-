const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// CREATE - Render registration form
app.get('/', (req, res) => {
    res.render("index");
});

// CREATE - Process form data and save to database
app.post('/create', async (req, res) => {
    const { name, email, image } = req.body;
    await userModel.create({ name, email, image });
    res.redirect('/read');
});

// READ - Fetch and display all users
app.get('/read', async (req, res) => {
    const users = await userModel.find();
    res.render("read", { users });
});

// UPDATE - Render edit form with existing user data
app.get('/edit/:id', async (req, res) => {
    const user = await userModel.findOne({ _id: req.params.id });
    res.render("edit", { user });
});

// UPDATE - Save the newly modified data into MongoDB
app.post('/update/:id', async (req, res) => {
    const { name, email, image } = req.body;
    await userModel.findOneAndUpdate({ _id: req.params.id }, { name, email, image }, { new: true });
    res.redirect('/read');
});

// DELETE - Remove user from database using ID
app.get('/delete/:id', async (req, res) => {
    await userModel.findOneAndDelete({ _id: req.params.id });
    res.redirect('/read');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running smoothly on port ${PORT}`));