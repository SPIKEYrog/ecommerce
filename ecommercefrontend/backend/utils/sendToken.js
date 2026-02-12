const sendToken = (user, statusCode, res) => {
    const token = user.getJwtToken();

    const options = {
        expires: new Date(
            Date.now() + (process.env.COOKIE_EXPIRE || 7) * 24 * 60 * 60 * 1000
        ),
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
    };

    // Remove password from output
    const userObj = user.toObject();
    delete userObj.password;

    res.status(statusCode).cookie('token', token, options).json({
        success: true,
        token,
        user: userObj,
    });
};

module.exports = sendToken;
