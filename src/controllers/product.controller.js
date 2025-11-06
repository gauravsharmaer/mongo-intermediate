const Product = require("../models/product.model.js");

const getProductStats = async (req, res) => {
  try {
    const result = await Product.aggregate([
      //1st condition is get all products which are in stocks and price is greater than 100
      {
        $match: {
          instocks: true,
          price: {
            $gte: 100,
          },
        },
      },
      //group documents by category and then avg of each actegory
      {
        $group: {
          _id: "$category",
          avgPrice: {
            $avg: "$price",
          },
          count: {
            $sum: 1,
          },
        },
      },
    ]);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "something went wrong",
    });
  }
};

//list pf common aggregate operators
const getProductAnalysis = async (req, res) => {
  try {
    const result = await Product.aggregate([
      {
        //give all products where category is category 1
        $match: {
          category: "category 1",
        },
      },
      {
        $group: {
          _id: null, //null means no grouping or for all products
          avgPrice: {
            $avg: "$price",
          },
          minPrice: {
            $min: "$price",
          },
          maxPrice: {
            $max: "$price",
          },
          totalPrice: {
            $sum: "$price",
          },
        },
      },
      //what we need to see in result object0 will not be shown and 1 will be shown
      {
        $project: {
          _id: 0,
          totalPrice: 1,
          avgPrice: 1,
          minPrice: 1,
          maxPrice: 1,
          //calculate price range max-min
          priceRange: {
            $subtract: ["$maxPrice", "$minPrice"],
          },
        },
      },
    ]);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "something went wrong",
    });
  }
};

const insertSampleProducts = async (req, res) => {
  try {
    const result = await Product.insertMany([
      {
        name: "product 1",
        category: "category 1",
        price: 100,
        instocks: true,
        tags: ["tag 1", "tag 2"],
      },
      {
        name: "product 2",
        category: "category 1",
        price: 200,
        instocks: false,
        tags: ["tag 3", "tag 4"],
      },
      {
        name: "product 3",
        category: "category 3",
        price: 30,
        instocks: true,
        tags: ["tag 1", "tag 6"],
      },
      {
        name: "product 4",
        category: "category 4",
        price: 40,
        instocks: false,
        tags: ["tag 5", "tag 6"],
      },
    ]);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = { insertSampleProducts, getProductStats, getProductAnalysis };
