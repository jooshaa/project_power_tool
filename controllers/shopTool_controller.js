const db = require('../config/db.config')

const create_shopTool = (req, res) => {
    const values = [
        req.body.shop_id,
        req.body.tool_id,
        req.body.rent_price
    ]

    const query = `INSERT INTO shop_tool (shop_id, tool_id, rent_price ) values (?,?,?)`

    db.query(query, values,
        (error, results) => {
            if (error) {
                return res.status(400).json({
                    error: 'error',
                    message: "error in adding",
                    details: error.message
                })
            }
            res.json({
                message: 'added successfully',
                result: results.body
            })
        }
    )
}

const get_shopTool = (req, res) => {

    db.query(`SELECT * FROM shop_tool`, (error, results) => {
        if (error) {
            return res.status(400).json({
                error: 'error',
                message: "error in getting"
            })
        }
        res.json({
            message: 'got successfully',
            result: results
        })
    })
}

const patch_shopTool = (req, res) => {
     const values = [
        req.body.shop_id,
        req.body.tool_id,
        req.body.rent_price
    ]

   // const { id } = req.params

    db.query(`UPDATE shop_tool SET name=?, brand=?, description=?, tool_price=? WHERE id=?`, 
        (values), (error, results) => {
        if (error) {
            return res.status(400).json({
                error: 'error',
                message: "error in patching"
            })
        }
        res.json({
            message: 'patched successfully',
            result: results
        })
    })
}


const delete_shopTool = (req, res) => {
    const { id } = req.params

    db.query(`DELETE FROM shop_tool WHERE id=?`, [id], (error, results) => {
        if (error) {
            return res.status(400).json({
                error: 'error',
                message: "error in deleting"
            })
        }
        res.json({
            message: 'deleted successfully',
            result: results
        })
    })
}


module.exports = {
    create_shopTool,
    get_shopTool,
    patch_shopTool,
    delete_shopTool,
}