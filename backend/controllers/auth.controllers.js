const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Auth = require('../modules/auth.modules');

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

const genarateToken = (id) => {
    const secret = process.env.JWT_TOKEN;
    return jwt.sign({ id }, secret, {
        expiresIn: '1d'
    })
}

const register = async (req, res) => {
    try {
        const { name, password } = req.body;
        if (!name || !password) {
            return errorResponds(res, "All feilds required", 400);
        }

        const findExist = await Auth.findOne({ name });
        if (findExist) {
            return errorResponds(res, "User already exist", 400);
        }

        const hashPass = await bcrypt.hash(password, 10);
        const newOne = await Auth.create({ name, password: hashPass });
        return successResponds(res, "User register success", newOne, 200)
    } catch (error) {
        console.log(error.message)
        return errorResponds(res, error.message, 500);
    }

};

const logIn = async (req, res) => {
    try {
        const { name, password } = req.body;
        if (!name || !password) {
            return errorResponds(res, "All feilds required", 400);
        }
        const findUser = await Auth.findOne({ name });
        if (!findUser) {
            return errorResponds(res, "User not found", 404);
        }
        const matchPass = await bcrypt.compare(password, findUser.password);
        if (!matchPass) {
            return errorResponds(res, "User Password wrong", 404);
        }
        const token = genarateToken(findUser._id);
        return res.status(200).json({
            message: "Login successfuly",
            data: findUser,
            token,
            status: 200
        })

    } catch (error) {
        console.log(error)
        return errorResponds(res, error.message, 500)
    }
};

const logOut = async (req, res) => { };

const getAllUsers = async (req, res) => {
    const data = await Auth.find()
    return successResponds(res, "Fetch all registerd users successfuly", data, 200)
 };

const getMe = async (req, res) => {
    const data = await Auth.findById(req.params.id)
    res.status(200).json({
        message: "User get me successfuly",
        data
    })
};

module.exports = {
    register,
    logIn,
    logOut,
    getMe,
    getAllUsers
}
