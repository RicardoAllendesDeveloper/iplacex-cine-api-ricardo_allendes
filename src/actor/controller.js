import { ObjectId } from 'mongodb';
import client from '../common/db.js';

// Constantes globales
const actorCollection = client.db('cine-db').collection('actores');
const peliculaCollection = client.db('cine-db').collection('peliculas');

// POST: Insertar actor (Con validación cruzada)
export const handleInsertActorRequest = async (req, res) => {
    let data = req.body;
    
    //  Buscamos en la base de datos si existe una película con el nombre entregado
    peliculaCollection.findOne({ nombre: data.nombrePelicula })
        .then((pelicula) => {
            // Si la película no existe, detenemos todo y lanzamos error
            if (!pelicula) {
                return res.status(400).json({ error: "La película especificada no existe en la base de datos." });
            }

            // Si la película existe, armamos el objeto Actor usando el _id de esa película
            let actor = {
                idPelicula: pelicula._id.toString(),
                nombre: data.nombre,
                edad: data.edad,
                estaRetirado: data.estaRetirado,
                premios: data.premios
            };

            // Insertamos al actor
            actorCollection.insertOne(actor)
                .then((result) => {
                    if (result.acknowledged) {
                        res.status(201).json({ _id: result.insertedId, ...actor });
                    } else {
                        res.status(500).json({ error: "Error al registrar el actor" });
                    }
                })
                .catch((error) => res.status(500).json({ error: error.message }));
        })
        .catch((error) => res.status(500).json({ error: error.message }));
};

// GET: Obtener todos los actores
export const handleGetActoresRequest = async (req, res) => {
    actorCollection.find({}).toArray()
        .then((actores) => res.status(200).json(actores))
        .catch((error) => res.status(500).json({ error: error.message }));
};

// GET: Obtener actor por ID
export const handleGetActorByIdRequest = async (req, res) => {
    let id = req.params.id;
    try {
        let oid = new ObjectId(id);
        actorCollection.findOne({ _id: oid })
            .then((actor) => {
                if (actor) {
                    res.status(200).json(actor);
                } else {
                    res.status(404).json({ error: "Actor no encontrado" });
                }
            })
            .catch((error) => res.status(500).json({ error: error.message }));
    } catch (error) {
        return res.status(400).json({ error: "Id mal formado" });
    }
};

// GET: Obtener actores por ID de película
export const handleGetActoresByPeliculaIdRequest = async (req, res) => {
    let peliculaId = req.params.pelicula; 
    actorCollection.find({ idPelicula: peliculaId }).toArray()
        .then((actores) => res.status(200).json(actores))
        .catch((error) => res.status(500).json({ error: error.message }));
};