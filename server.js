import express from 'express';
import cors from 'cors';
import { connectDB } from './src/common/db.js';
import peliculaRoutes from './src/pelicula/routes.js';
import ActorRoutes from './src/actor/routes.js';

const app = express();
const PORT = 3000; // lo dejamos escuchando en el puerto 3000, según requierimiento de la pauta.

// configuración de middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', peliculaRoutes); // prefijo para las rutas de películas
app.use('/api', ActorRoutes); // prefijo para las rutas de actores

// dejaremos la ruta por defecto (solo get)

app.get('/', (req, res) => {
    res.status(200).json({ message: '¡Bienvenido a la API de Cine!' });
});

// iniciamos el servidor y conectamos a la base de datos
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor Express escuchando en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('No se pudo levantar el servidor Express. Error al conectar a la base de datos:', error);
    });