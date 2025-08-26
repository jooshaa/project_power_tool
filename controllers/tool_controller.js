const db = require('../config/db.config')

const createTool = (req, res) => {
    const values = [
        req.body.name,
        req.body.brand,
        req.body.description,
        req.body.tool_price
    ]

    const query = `INSERT INTO tool (name, brand, description, tool_price ) values (?,?,?,?)`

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

const getTool = (req, res) => {

    db.query(`SELECT * FROM tool`, (error, results) => {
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

const patchTool = (req, res) => {
    const values = [
        req.body.name,
        req.body.brand,
        req.body.description,
        req.body.tool_price,
        req.params.id
    ]

   // const { id } = req.params

    db.query(`UPDATE tool SET name=?, brand=?, description=?, tool_price=? WHERE id=?`, 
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


const deleteTool = (req, res) => {
    const { id } = req.params

    db.query(`DELETE FROM tool WHERE id=?`, [id], (error, results) => {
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
    createTool,
    getTool,
    patchTool,
    deleteTool,
}
