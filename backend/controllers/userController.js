const User = require("../models/User");

// Get All Users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Update User
exports.updateUser = async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).select("-password");

        res.status(200).json({
            message: "User Updated Successfully",
            updatedUser,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Delete User
exports.deleteUser = async (req, res) => {
    try {
        if (req.user.id === req.params.id) {
            return res.status(400).json({
                message: "You cannot delete your own account",
            });
        }
        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User Deleted Successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};