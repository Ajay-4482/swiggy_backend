const express = require("express");
const cors = require("cors");

const tourRouter = require("./Routes/tourRoutes");
const userRouter = require("./Routes/userRoutes");
const menuRoutes = require("./Routes/menuRoutes");
const restaurantRoutes = require("./Routes/restaurantRoutes");

const app = express();
app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
    req.requestTime = new Date().toISOString();
    next();
});



// app.get();//Read
// app.post();//Write
// app.delete();//delete
// app.patch();//update

//status code:
//1xx: Informational
//2xx: Success
//3xx: Redirection
//4xx: Client Error
//5xx: Server Error
//CRUC: C:Create(post) R:Read(get) U:Update(put and patch) D:Delete(delete) 

//controllers
//Tour controllers




//routes
//Tour routes
// Step 1
// app.get("/api/v1/tours", getAllTours);

// app.get("/api/v1/tours/:id", getTour);

// app.post("/api/v1/tours",validateBody, createTour);

// app.patch("/api/v1/tours/:id", updateTour);

// app.delete("/api/v1/tours/:id", deleteTour);






// user routes
// app.get("/api/v1/user", getUser);

// app.post("/api/v1/user", createUser);

// app.patch("/api/v1/user/:id", updateUser);

// app.delete("/api/v1/user/:id", deleteUser);

app.use("/api/v1/menus", menuRoutes);
app.use("/api/v1/restaurants", restaurantRoutes);
app.use("/api/v1/tours", tourRouter);
app.use("/api/v1/user", userRouter);

module.exports = app;
