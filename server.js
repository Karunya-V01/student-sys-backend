const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./models');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/admin', require('./routes/admin.routes'));
app.use('/users', require('./routes/user.routes'));

// Sync DB and add default admin
db.sequelize.sync({ force: false }).then(async () => {
  console.log('DB synced');

  const adminExists = await db.Admin.findOne({ where: { email: 'admin@gmail.com' } });
  if (!adminExists) {
    await db.Admin.create({ email: 'admin@gmail.com', password: 'admi@123' });
    console.log('Default admin created');
  }
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
