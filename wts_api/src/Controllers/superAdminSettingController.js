import State from '../Models/SuperAdmin/state.js'
import Country from '../Models/SuperAdmin/Country.js'
import City from '../Models/SuperAdmin/City.js'



const createState = async (req, res, next) => {
    let { stateID, countryID, name } = req.body;

    let existingState;

    try {
        existingState = await State.findOne({ stateID })
    } catch (e) {
        console.log(e)
    }

    if (existingState) {
        return res.status(200).json({
            message: "Id All Rady Existing",
            status: "failed"
        })
    }

    const state = new State({
        stateID: stateID,
        countryID: countryID,
        name: name
    })
    try {
        state.save();
        return res.status(201).json({ message: "State created!", status: "Success" })
    } catch (err) {
        return res.status(400).json({ message: err, status: "Failed" })
    }





}
const createCity = async (req, res, next) => {
    let { cityID, stateID, name } = req.body;

    let existingState;

    try {
        existingState = await City.findOne({ cityID })
    } catch (e) {
        console.log(e)
    }

    if (existingState) {
        return res.status(400).json({
            message: "Id All Rady Existing",
            status: "failed"
        })
    }

    const city = new City({
        cityID: cityID,
        stateID: stateID,
        name: name
    })
    try {
        city.save();
        return res.status(201).json({ message: "City created!", status: "Success" })
    } catch (err) {
        return res.status(400).json({ message: err, status: "Failed" })
    }
}

const createCountry = async (req, res, next) => {
    let { countryID, name, abbreviation } = req.body;
debugger
    let existingState;

    try {
        existingState = await Country.findOne({ countryID })
    } catch (e) {
        console.log(e)
    }

    if (existingState) {
        return res.status(204).json({
            message: "Id All Rady Existing",
            status: "failed"
        })
    }

    const country = new Country({
        countryID: countryID,
        name: name,
        abbreviation: abbreviation
    })
    try {
        country.save();
        return res.status(201).json({ message: "Country created!", status: "Success" })
    } catch (err) {
        return res.status(400).json({ message: err, status: "Failed" })
    }
}
const getCountry = async (req, res, next) => {
    let country;
    try {
        country = await Country.find();
    } catch (err) {
        console.log(err)
    }

    if (!country) {
        return res.status(404).json({
            message: "User not found!"
        })
    }

    return res.status(200).json({
        data: country,
        status: 'Success'
    })



}

const getSateByID = async (req, res, next) => {
    let countryID = Number(req.query.countryID)
    let state;
    if (countryID == 0) {
        try {
            state = await State.find({});
        } catch (err) {
            console.log(err)
        }

        if (!state) {
            return res.status(404).json({
                message: "User not found!",
                status: "falied"
            })
        }

        return res.status(200).json({
            data:state,
            status: "Success"
        })
    }
    if (countryID) {
        try {
            state = await State.find({ countryID: countryID })
        } catch (err) {
            return res.status(404).json({
                message: err
            })
        }

        if (state.length == 0) {
            return res.status(204).json({
                message: "User not found!",
                status: "falied"
            })
        }

        return res.status(200).json({
            data: state,
            status: "Success"
        })
    }
}
const getCityID = async (req, res, next) => {
    let stateID = req.query.stateID
    let city;
    if (stateID == 0) {
        try {
            city = await City.find();
        } catch (err) {
            console.log(err)
        }

        if (!city) {
            return res.status(204).json({
                message: "User not found!"
            })
        }

        return res.status(200).json({
            data:city,
            status: "Success"
        })
    }
    if (stateID) {
        try {
            city = await City.find({ stateID: stateID })
        } catch (err) {
            console.log(err)
        }

        if (city.length == 0) {
            return res.status(204).json({
                message: "User not found!"
            })
        }

        return res.status(200).json({
            data: city,
            status: "Success"
        })
    }
}


export { createState, createCountry, getCountry, getSateByID, getCityID, createCity };