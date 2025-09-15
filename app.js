const mongoose = require('mongoose');

const uri = "mongodb+srv://karunya0112:Karu0112@cluster0.laalerx.mongodb.net/test?retryWrites=true&w=majority";

async function main() {
  try {
      console.log("connecting..");
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB Atlas with Mongoose');

    // Define a schema
    const userSchema = new mongoose.Schema({
      name: String,
      age: Number,
      email: String,
    });

    // Create a model
    const User = mongoose.model('User', userSchema);

    // Sample data
    const users = [
      { name: 'Alice', age: 25, email: 'alice@example.com' },
      { name: 'Bob', age: 30, email: 'bob@example.com' },
      { name: 'Charlie', age: 28, email: 'charlie@example.com' }
    ];

    // Insert many users
    const result = await User.insertMany(users);
    console.log(`${result.length} users inserted`);

    // Close connection
    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
