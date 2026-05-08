import { MongoClient } from 'mongodb';

const URI = 'mongodb+srv://eva3_express:G2W2qAf0A26rkzz5@cluster-express.wiyhahc.mongodb.net/cine-db?retryWrites=true&w=majority&appName=cluster-express';

const client = new MongoClient(URI);

export const connectDB = async () => {
    try {
        await client.connect();
        console.log('Conexión existosa a MongoDB Atlas');
        return client;
    } catch (error) {
        console.error('Error al conectar a MongoDB Atlas:', error);
        throw error;
    }
};

export default client;