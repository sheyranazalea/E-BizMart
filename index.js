const express = require("express");
const app = express();
const dotenv = require("dotenv").config(); 
const connectDB = require("./config/connectDb"); 
const path = require("path");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const kategoriRoutes = require("./routes/kategoriRoutes");
const barangRoutes = require("./routes/barangRoutes");
const keranjangRoutes = require("./routes/keranjangRoutes");
const pembelianRoutes = require("./routes/pembelianRoutes");
const penjualanRoutes = require("./routes/penjualanRoutes");

const port = process.env.PORT; 

connectDB(); 


app.get("/", (req, res) => {
  res.redirect("/auth/login");
});

app.use(express.urlencoded({ extended: true}));
app.use(express.json());

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: 'rahasia-anda',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

app.use("/auth", authRoutes);
app.use("/kategori", kategoriRoutes);
app.use("/barang", barangRoutes);
app.use("/keranjang", keranjangRoutes);
app.use("/pembelian", pembelianRoutes);
app.use("/penjualan", penjualanRoutes);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});