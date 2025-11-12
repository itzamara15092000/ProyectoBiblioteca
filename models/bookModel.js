import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: { type: String, required: true },
  genero: { type: String },
  paginasTotales: { type: Number, required: true },
  paginaActual: { type: Number, default: 0 },
  estado: {
    type: String,
    enum: ["Pendiente", "Leyendo", "Terminado", "Abandonado"],
    default: "Pendiente"
  },
  fechaCreacion: { type: Date, default: Date.now }
});

export default mongoose.model("Book", bookSchema);
