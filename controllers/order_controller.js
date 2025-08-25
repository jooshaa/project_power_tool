const db = require('../config/db.config')

const createOrder = (req, res) =>{
    const {client_id, shop_tool_id, order_date, period, tool_price} = req.body

    const query = `INSERT INTO order (client_id, shop_tool_id, order_date, period, tool_price)
    values
    (?,?,?,?,?)`

    db.query(query, [client_id, shop_tool_id, order_date, period, tool_price],
        (error, results)=>{
            if(error){
                return res.status(400).json({
                    error: 'error',
                    message: "error in adding"
                })
            }
            res.json({
                message: 'added successfully',
                result: results.body
            })
        }
    )
}

module.exports = {
    createOrder
}