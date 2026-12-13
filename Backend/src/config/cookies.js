const isProduction = process.env.NODE_ENV === "production";

const refreshCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/auth"
};

const refreshCookieClearOptions = { ...refreshCookieOptions };
delete refreshCookieClearOptions.maxAge;

module.exports = {
    refreshCookieOptions,
    refreshCookieClearOptions
};
