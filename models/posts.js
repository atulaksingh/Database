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
  email: String,
});
const postSchema = new Schema({
  content: String,
  like: Number,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const User = mongoose.model("UserAccount", userSchema);
const Post = mongoose.model("Post", postSchema);

const addPost = async () => {
  //   let user1 = new User({
  //     username: "Jane Doe",
  //     email: "abc@gmail.com",
  //   });

  let user1 = await User.findOne({ username: "Jane Doe" });
  console.log("user1", user1);

  let post = new Post({
    content: "This is a post2222222222222",
    like: 8,
  });
  post.user = user1;
  //   await user1.save();
    await post.save();
};

addPost();
