const {User} = require("../models/user");

async function handleUserSignup(req, res) {
    try {
        const { name, email, password } = req.body;
        await User.create({ name, email, password });
        return res.redirect("/");
    } catch (error) {
        return res.status(404).render("signup", {error: error.message});
    }
}

async function handleUserLogin(req, res) {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if(!user)
        {
            return res.render("login",{
                error : "Invalid email or password"
            })
        }
        return res.redirect("/");
    } catch (error) {
        return res.status(404).render("login", {error: error.message});
    }
}
module.exports = {
    handleUserSignup,
    handleUserLogin,
}