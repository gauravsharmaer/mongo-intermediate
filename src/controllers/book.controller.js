const Author = require("../models/Author.model.js");
const Book = require("../models/Book.model.js");

const createAuthor = async (req, res) => {
  try {
    const { name, bio } = req.body;
    const newlyCreatedAuthor = await Author.create({ name, bio });
    res.status(201).json({
      success: true,
      message: "Author Created  successfully",
      data: newlyCreatedAuthor,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "something went wrong",
    });
  }
};

const createBook = async (req, res) => {
  try {
    //author is id of author who created book
    const { title, author } = req.body;
    const newlyCreatedBook = await Book.create({ title, author });
    res.status(201).json({
      success: true,
      message: "Book Created  successfully",
      data: newlyCreatedBook,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "something went wrong",
    });
  }
};

const getBookWithAuthor = async (req, res) => {
  try {
    const { id } = req.params;
    //because of populate we will get full author details not just author id  from author collection
    const book = await Book.findById(id).populate("author");
    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "something went wrong",
    });
  }
};

module.exports = {
  createAuthor,
  createBook,
  getBookWithAuthor,
};
