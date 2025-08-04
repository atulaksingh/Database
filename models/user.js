const mongoose = require("mongoose");
const Schema = mongoose.Schema;
main()
  .then(() => console.log("MongoDB Connection Success"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const userSchema = new Schema({
  username: String,
  address: [
    {
      _id: false,
      location: String,
      city: String,
    },
  ],
});

const User = mongoose.model("User", userSchema);

const addUser = async () => {
  let user1 = new User({
    username: "John Doe",
    address: [{ location: "123 Main St", city: "New York" }],
  });
  user1.address.push({ location: "456 Elm St", city: "Los Angeles" });
  await user1.save();
  console.log("User added:", user1);
};
addUser();
