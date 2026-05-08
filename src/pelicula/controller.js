import {ObjectId} from "mongodb";
import client from "../common/db.js";

// Constante global
const peliculasCollection = client.db('cine-db').collection('peliculas');

// Función para crear una nueva película
export const handleInsertPeliculaRequest = async (req, res) => {
    let data = req.body;

    let pelicula = {
        nombre: data.nombre,
        generos: data.generos,
        anioEstreno: data.anioEstreno
    };

    peliculasCollection.insertOne(pelicula)
        .then(result => {
            if (result.acknowledged) {
                res.status(201).json({ _id: result.insertedId, ...pelicula });
            } else {
                res.status(500).json({ error: 'Error al insertar la película' });
            }
        })
        .catch(error => {
            res.status(500).json({ error: error.message });
        });
};

// Función para obtener todas las películas
export const handleGetPeliculasRequest = async (req, res) => {
    peliculasCollection.find({}).toArray()
        .then(peliculas => {
            res.status(200).json(peliculas);
        })
        .catch(error => {
            res.status(500).json({ error: error.message });
        });
};

// Función para obtener una película por su ID
export const handleGetPeliculaByIdRequest = async (req, res) => {
    const  id  = req.params.id;

    try {
        let id = req.params.id;
        peliculasCollection.findOne({ _id:oid})
            .then(pelicula => {
                if (pelicula) {
                    res.status(200).json(pelicula);
                } else {
                    res.status(404).json({ error: 'Película no encontrada' });
                }
            })
            .catch(error => {
                res.status(500).json({ error: error.message });
            });
    } catch (error) {
        res.status(400).json({ error: "ID malformado" });
    }
};

// Función para actualizar una película por su ID
export const handleUpdatePeliculaByIdRequest = async (req, res) => {
    let id = req.params.id;
    let data = req.body;

    try {
        let oid = new ObjectId(id);
        let peliculaActualizada = {
            nombre: data.nombre,
            generos: data.generos,
            anioEstreno: data.anioEstreno
        };

        peliculasCollection.updateOne({ _id: oid }, { $set: peliculaActualizada })
            .then(result => {
                if (result.matchedCount === 0) {
                    res.status(404).json({ error: 'Película no encontrada' });
                } else {
                    res.status(200).json({ _id: oid, ...peliculaActualizada });
                }
            })
            .catch(error => {
                res.status(500).json({ error: error.message });
            });
    } catch (error) {
        res.status(400).json({ error: "ID malformado" });
    }
};

// Función para eliminar una película por su ID
export const handleDeletePeliculaByIdRequest = async (req, res) => {
    let id = req.params.id;

    try {
        let oid = new ObjectId(id);
        peliculasCollection.deleteOne({ _id: oid })
            .then(result => {
                if (result.deletedCount === 0) {
                    res.status(404).json({ error: 'Película no encontrada' });
                } else {
                    res.status(200).json({ message: 'Película eliminada correctamente' });
                }
            })
            .catch(error => {
                res.status(500).json({ error: error.message });
            });
    } catch (error) {
        res.status(400).json({ error: "ID malformado" });
    }
};
