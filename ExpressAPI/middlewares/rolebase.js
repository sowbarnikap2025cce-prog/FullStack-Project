const rolebase = (...roles) => {
    return (req, res, next) => {
        let role = req.body.role

        if (roles.includes(role)) {
            next()
        }
        else {
            return res.send('Not allowed')
        }
    }
}

export default rolebase