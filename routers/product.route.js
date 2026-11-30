const express = require("express");
const router = express.Router();
const pool = require("../config/database.js");
const {authenticate,requireadmin} = require("../middleware/auth.middleware.js");


router.get("/product{/:id}",  async (req, res) => {
    let product_name = req.query.name;
    let min_price = req.query.min_price;
    let max_price = req.query.max_price;
    let product_id = req.params.id;
    const categoryId = req.query.category_id;

    // Filter products by category
    if (categoryId) {
        try {
            const [rows] = await pool.query(
                "SELECT * FROM products WHERE category_id = ?",
                [categoryId]
            );
            res.json(rows);
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Database error"
            });
        }
    }

    if (product_name !== undefined) {
        try {
        const [rows] = await pool.query(
            "SELECT * FROM products WHERE name = ?",
            [product_name]
        );
        res.status(200).json(rows);
        } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Database error"
        });
        }
    }


    if (product_id !== undefined) {
        try {
        const [rows] = await pool.query(
            "SELECT * FROM products WHERE id = ?",
            [product_id]
        );

        res.status(200).json(rows);
        } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
        }
    }


    if (min_price !== undefined && max_price !== undefined) {
        try {
        const [rows] = await pool.query(
            "SELECT * FROM products WHERE price BETWEEN ? AND ?",
            [min_price, max_price]
        );

        res.status(200).json(rows);
        } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
        }
    }


    if (product_id === undefined && product_name === undefined && min_price === undefined && max_price === undefined
         && categoryId === undefined) {
         const [rows] = await pool.query(
            "SELECT * FROM products"
        );
        res.status(200).json(rows);

        // try {
        // const [rows] = await pool.query(
        //     "SELECT * FROM product"
        // );

        // res.status(200).json(rows);
        // } catch (error) {
        // console.error(error);

        // res.status(500).json({
        //     message: "Database error"
        // });
        // }
    }

    res.status(200).json(product_list);


});

router.post("/create_product", authenticate, requireadmin, async (req, res) => {
    let form = req.body;
       
    try {
        const [result] = await pool.query(
            "INSERT INTO product (name, description, price, stock, image, category_id ) VALUES (?, ?, ?, ?, ?, ?)",
            [form.name, form.description, form.price, form.stock, form.image, form.category_id]
        );
        
        res.status(201).json({
            id: result.insertId,
            name: form.name,
            description: form.description,
            price: form.price,
            stock: form.stock,
            image: form.image,
            category_id: form.category_id,  
            created_at: new Date().toISOString().slice(0, 19).replace("T", " ")
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});
router.put("/update_product", authenticate, requireadmin, async (req, res) => {
    let form = req.body;
    

    try {
        const [result] = await pool.query(
            "UPDATE product SET name = ?, description = ?, price = ?, stock = ?,image = ? ,category_id = ? WHERE id = ?",
            [form.name, form.description, form.price, form.stock, form.image, form.category_id, form.id]
        );

        res.status(201).json({
            id: form.id,
            name: form.name,
            description: form.description,
            price: form.price,
            stock: form.stock,   
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});
router.delete("/delete_product", authenticate, requireadmin, async (req, res) => {
    let form = req.body;
    try {
        const [result] = await pool.query(
            "DELETE FROM product WHERE id = ?",
            [form.id]
        );

        res.status(200).json({
            status: "Product deleted successfully ID: " + form.id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Database error"
        });
    }
});



module.exports = router;