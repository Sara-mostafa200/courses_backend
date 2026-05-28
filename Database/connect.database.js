const mongoose = require('mongoose');

const url = process.env.MONGO_URL


async function main() {
  try {
    await mongoose.connect(url);

    console.log('hi sara we connect successfully');
  } catch (error) {
    console.log(error);
  }
}



module.exports = {main}