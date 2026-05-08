import { ObjectId } from "mongodb";

export const Pelicula = {
    _id: ObjectId,
    nombre: 'string',
    gneros: 'array',
    anioEstrneo: 'int'
};