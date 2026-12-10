
/*import { User } from '../model/usersSchema.js';

// GET all users
export const users = async (req, res) => {
    try {
        const data = await User.find();

        res.status(200).json(data);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET single user by ID
export const singleusers = async (req, res) => {
    try {
        const data = await User.findById(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(data);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// CREATE a new user
export const create = async (req, res) => {
    try {
        const data = await User.create(req.body);

        res.status(201).json({
            message: "User created successfully",
            data: data
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
 */




import { User } from '../model/usersSchema.js'

// GET all users
export const users = async (req, res) => {
    try {
        const data = await User.find()
        res.status(200).send(data)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// GET single user
export const singleusers = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)

        if (!user) {
            return res.status(404).send("User not found")
        }

        res.status(200).send(user)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// CREATE user
export const create = async (req, res) => {
    try {
        const user = await User.create(req.body)
        res.status(201).send(user)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

export const checkUser = async (req, res) => {
    res.status(200).json({
        valid: true
    });
};

// UPDATE user
export const update = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!user) {
            return res.status(404).send("User not found")
        }

        res.status(200).send(user)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// DELETE user
export const remove = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)

        if (!user) {
            return res.status(404).send("User not found")
        }

        res.status(200).send("Deleted successfully")
    } catch (error) {
        res.status(500).send(error.message)
    }
}