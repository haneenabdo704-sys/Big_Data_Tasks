const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String
});

const Student = mongoose.model('Student', studentSchema);

async function main() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/college');
    console.log('Connected to MongoDB');

    const student = await Student.create({
      name: 'Ahmed',
      age: 21,
      department: 'CS'
    });
    console.log('Added:', student);

    const students = await Student.find();
    console.log('All students:', students);

    const updated = await Student.findByIdAndUpdate(
      student._id,
      { age: 22 },
      { new: true }
    );
    console.log('Updated:', updated);

    await Student.findByIdAndDelete(student._id);
    console.log('Student deleted');
  } catch (err) {
    console.log('Error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

main();
