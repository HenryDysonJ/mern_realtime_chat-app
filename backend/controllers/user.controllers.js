const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../modules/user.modules');

const successResponds = (res, message, data, statusCode) => {
    return res.status(statusCode).json({
        status: "success",
        data,
        message
    })
}

const errorResponds = (res, message, statusCode) => {
    return res.status(statusCode).json({
        status: "Failed",
        message
    })
}

const createUser = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !password || !password) {
        errorResponds(res, "All feilds are required", 400)
    }

    const isExisting = await User.findOne({ email });

    if (isExisting) {
        errorResponds(res, "User already exists", 400);
    }

    const hashPass = await bcrypt.hash(password, 10);

    const newUser = { name, email, password: hashPass };
    const user = await User.create(newUser);

    successResponds(res, "User created success", newUser, 200);
};

const getAllUser = async (req, res) => {
    const allUser = await User.find();
    successResponds(res, "Fetched all users success", allUser, 200);
};

const getSingleUser = async (req, res) => {
    const id = req.params.id;
    const findId = await User.findById(id);

    if (!findId) {
        return errorResponds(res, "User not found", 404);
    }
    successResponds(res, "Update user succesful", findId, 201)
};

const updateUser = async (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;
    const findId = await User.findById(id);

    if (!findId) {
        return errorResponds(res, "User not found", 404);
    }

    const update = await User.findByIdAndUpdate(
        id, { name, email }, { new: true }
    )

    successResponds(res, "Update user succesful", update, 201)
};

const deleteUser = async (req, res) => {
    const id = req.params.id;
     const findId = await User.findById(id);

    if (!findId) {
        return errorResponds(res, "User not found", 404);
    }

    const deleted = await User.findByIdAndDelete(id)

    successResponds(res, "Deleted user succesful", deleted, 201)
 };

module.exports = {
    createUser,
    getAllUser,
    getSingleUser,
    updateUser,
    deleteUser
}