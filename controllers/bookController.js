import Book from "../models/bookModel.js";

// 📘 Obtener todos los libros
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener libros" });
  }
};

// ➕ Crear un nuevo libro
export const createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (error) {
    res.status(400).json({ message: "Error al crear libro" });
  }
};

// ✏️ Actualizar un libro
export const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: "Error al actualizar libro" });
  }
};

// ❌ Eliminar un libro
export const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Libro eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ message: "Error al eliminar libro" });
  }
};
