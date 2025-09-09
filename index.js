const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
async function main() {
    await mongoose.connect(MONGO_URL);
}

main().then(()=>{
    console.log("connected to db");
}).catch((err)=>{
    console.log(err);
});

app.get("/",(req,res)=>{
    res.send("hi i am root");
});


//Index Route
app.get("/listings",wrapAsync(async(req,res)=>{
    const allListing = await Listing.find({});
    res.render("listings/index",{allListing});
}));

//New Route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new");
});

//Show Route
app.get("/listings/:id",wrapAsync( async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show",{listing});
}));

//Create Route
app.post("/listings",wrapAsync (async(req,res,next)=>{
        const newListing = new Listing(req.body.listing);
        await newListing.save();
        res.redirect("/listings");
}));

//Edit Route
app.get("/listings/:id/edit",wrapAsync( async (req, res) => {
  const id = req.params.id.trim();
  const listing = await Listing.findById(id);
  res.render("listings/edit", { listing });
}));

//Update Route
app.put("/listings/:id",wrapAsync( async(req,res)=>{
     let {id} = req.params;
     await Listing.findByIdAndUpdate(id,{ ...req.body.listing});
     res.redirect(`/listings/${id}`);
}));

//Delete Route
app.delete("/listings/:id",wrapAsync(async(req,res)=>{
    let {id} = req.params;
    let deleteListing = await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    res.redirect("/listings");
}))

// app.get("/testListing",async(req,res)=>{
//     let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the Beach",
//         price: 1200,
//         location: "calangute,Goa",
//         country: "India"
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// });

// app.all("*",(req,res,next)=>{
//     next(new ExpressError(404,"Page nathi maltu bhaila!"));
// })

app.use((err,req,res,next)=>{
    let {statusCode,message} =err;
    res.status(statusCode).render("error.ejs",{message});
    // res.status(statusCode).send(message);
});

app.listen(8080,()=>{
    console.log("server is listening to port 8080");
});