const db = require('../config/db.config')

const createOrder = (req, res) =>{
    const {client_id, shop_tool_id, order_date, period, tool_price} = req.body

    const query = `INSERT INTO \`order\` (client_id, shop_tool_id, order_date, period, tool_price)
    values
    (?,?,?,?,?)`

    db.query(query, [client_id, shop_tool_id, order_date, period, tool_price],
        (error, results)=>{
            if(error){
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

const getOrder = (req, res) => {

    db.query("SELECT * FROM `order`", (error, results) => {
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

const patchOrder = (req, res) => {
     const values = [
        req.body.client_id,
        req.body.shop_tool_id,
        req.body.order_date,
        req.body.period,
        req.body.total_price,
        req.params.id

    ]

   // const { id } = req.params

    db.query(`UPDATE order SET client_id=?, shop_tool_id=?, order_date=?, period=?, total_price=? WHERE id=?`, 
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


const deleteOrder = (req, res) => {
    const { id } = req.params

    db.query(`DELETE FROM order WHERE id=?`, [id], (error, results) => {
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
    createOrder,
    getOrder,
    patchOrder,
    deleteOrder,
}
