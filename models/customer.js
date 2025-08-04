const mongoose = require("mongoose");
const Schema = mongoose.Schema;
main()
  .then(() => console.log("MongoDB Connection Success"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const orderSchema = new Schema({
  item: String,
  price: Number,
});
const customerSchema = new Schema({
  name: String,
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});

customerSchema.pre("findOneAndDelete", async () => {
  // console.log("Pre delete hook triggered");
});
customerSchema.post("findOneAndDelete", async (Customer) => {
  // console.log("Pre delete hook triggered");

  if (Customer.orders && Customer.orders.length > 0) {
    // console.log("Deleting associated orders:", Customer.orders);
    const DeleteOrders = await Order.deleteMany({
      _id: { $in: Customer.orders },
    });
    // console.log("Orders deleted:", DeleteOrders);
  }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

const addCustomer = async () => {
  let customer1 = new Customer({
    name: "Rahul Singh",
  });
  let order1 = new Order({
    item: "Pizza",
    price: 12.99,
  });
  let order2 = new Order({
    item: "Chocolate",
    price: 2.99,
  });
  // let order1 = await Order.findOne({ item: "Pizza" });
  // let order2 = await Order.findOne({ item: "Chocolate" });
  customer1.orders.push(order1);
  customer1.orders.push(order2);

  await order1.save();
  await order2.save();

  let result = await customer1.save();
  console.log("Customer added:", result);
};

const customerDelete = async () => {
  let deleteCustomer = await Customer.findByIdAndDelete(
    "68903b20fcb991cd446c7f32"
  );
  console.log("Customer deleted:", deleteCustomer);
};

customerDelete();

// addCustomer();
