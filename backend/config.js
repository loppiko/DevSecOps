const config = {
    "client-url": process.env.MONGO_URL || "mongodb://localhost:27017/mydatabase",
    "database": process.env.MONGO_DATABASE || "mydatabase",
    "port": process.env.PORT || 3001
}

module.exports = config;