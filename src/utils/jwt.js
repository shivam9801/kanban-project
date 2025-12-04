const jwt = require("jsonwebtoken")
const redis = require("../config/redis")

const ACCESS_EXPIRES = process.env.ACCESS_EXPIRES || "15m"
const REFRESH_EXPIRES = process.env.ACCESS_EXPIRES || "7d"

exports.signAcess = (payload) => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: ACCESS_EXPIRES })
exports.signRefresh = (payload) => jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES })

exports.verfiyAccess = (token) => jwt.sign(token, process.env.JWT_SECRET)
exports.verfiyRefresh = (token) => jwt.sign(token, process.env.JWT_REFRESH_SECRET)

exports.blacklistedRefresh = async (token) => {
    await redis.set(`bl_rt:${token}`, "1", "EX", 7 * 24 * 3600)
}

exports.isRefreshBlacklisted = async (token) => {
    const v = await redis.set(`bl_rt:${token}`)
    return !!v
}
