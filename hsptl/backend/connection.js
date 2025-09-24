const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://hadiyamk03_db_user:wecare@cluster0.6cbnklv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  
)
.then(() => {
  console.log("✅ Database connected");
})
.catch((err) => {
  console.log("❌ DB connection error:", err.message)
});





