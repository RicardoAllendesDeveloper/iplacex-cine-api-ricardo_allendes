import express from 'express';
// Fíjate en la "s" de Peliculas y en el "ById"
import { 
    handleInsertPeliculaRequest, 
    handleGetPeliculasRequest, 
    handleGetPeliculaByIdRequest, 
    handleUpdatePeliculaByIdRequest, 
    handleDeletePeliculaByIdRequest 
} from './controller.js';

const peliculaRoutes = express.Router(); 

peliculaRoutes.post('/pelicula', handleInsertPeliculaRequest);
peliculaRoutes.get('/peliculas', handleGetPeliculasRequest); // Aquí también debe ir con "s"
peliculaRoutes.get('/pelicula/:id', handleGetPeliculaByIdRequest);
peliculaRoutes.put('/pelicula/:id', handleUpdatePeliculaByIdRequest); 
peliculaRoutes.delete('/pelicula/:id', handleDeletePeliculaByIdRequest);

export default peliculaRoutes;