const fs = require("fs");
const Tour = require("./../Model/tourModel");

// const tours = JSON.parse(fs.readFileSync("./dev-data/tours.json", "utf-8"));

// exports.checkId = (req, res, next, val) => {
//     if (val > tours.length) {
//         return res.status(404).json({
//             status: "fail",
//             message: "your id is not unavailable check from middleware right now",
//         });
//     }
//     next();
// }

exports.getAllTours = async(req,res) => {
    try{
        const tours = await Tour.find();
        res.status(200).json({
        status:"success",
        result: tours.length,
        requestedAt: req.requestTime,
        data: {
            tours,
        },
    });
    }catch(err){
        res.status(400).json({
            status: "fail",
            message: err,
        })
    }
    
};

exports.getTour = async(req, res) => {
    try{
        // let id = req.params.id * 1;
        // const tour = tours.find((el) => el.id === id);
        const tour = await Tour.findById(req.params.id);
        res.status(200).json({
            status: "success",
            data: {
                tour,
            },
        });
    }catch(err){
        res.status(400).json({
            status: "fail",
            message: err,
        })
    }
};

exports.createTour = async(req, res) => {
    try{
        // const newId = tours[tours.length - 1].id + 1;
        // const newTour = Object.assign({id: newId}, req.body);
        const newTour = await Tour.create(req.body);
         res.status(201).json({
                status: "done",
                data: {
                    newTour,
                },
            });
    
    
    // tours.push(newTour);
    // fs.writeFile(
    //     "./dev-data/tours.json",
    //     JSON.stringify(tours),
    //     "utf-8",
    //     (err) => {
    //         res.status(201).json({
    //             status: "done",
    //             data: {newTour},
    //         });
    //     }
    // );
    }catch(err){
        res.status(400).json({
            status: "fail",
            message: err,
        });
    }
}

exports.updateTour = async(req, res) => {
    try{
        // let id = req.params.id * 1;
        const tour = await Tour.findByIdAndUpdate(req.params.id, req.body,{
            new: true,
            runValidators: true
        })
    
    // const tour = tours.find((el) => el.id === id);
        res.status(201).json({
            status: "Success",
            data: {
                tour,
            },
        });
    }catch(err){
        res.status(400).json({
            status: "fail",
            message: err,
        });
    }
    
};

exports.deleteTour = async(req, res) => {
    try{
        // const tour = tours.find((el) => el.id === id);
        await Tour.findByIdAndDelete(req.params.id);
        res.status(204).json({
            status: "Success",
            data: null,
        });
    }catch(err){
        res.status(400).json({
            status: "fail",
            message: err,
        });
    }
    
}