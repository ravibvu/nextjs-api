const username = process.env.MONGODB_USER
const password = process.env.MONGODB_PASSWORD

export const connectionStr = `mongodb+srv://${encodeURIComponent(username)}:${encodeURIComponent(password)}@cluster0.s5twc11.mongodb.net/productDB?appName=Cluster0`