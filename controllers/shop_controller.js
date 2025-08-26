const db = require('../config/db.config')

const createShop = (req, res) =>{
    const {name, owner_id, phone_number, district_id, address, location} = req.body

    const query = `INSERT INTO shop (name, owner_id, phone_number, district_id, address, location)
    values
    (?,?,?,?,?,?)`

    db.query(query, [name, owner_id, phone_number, district_id, address, location],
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
                result: results
            })
        }
    )
}

const getShop = (req, res) => {

    db.query("SELECT * FROM `shop`", (error, results) => {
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

const patchShop = (req, res) => {
     const values = [
        req.body.name,
        req.body.owner_id,
        req.body.phone_number,
        req.body.district_id,
        req.body.address,
        req.body.total_price,
        req.params.id

    ]

   // const { id } = req.params

    db.query(`UPDATE shop SET clien_id=?, phone_number=?, district_id=?, address=?, location=? WHERE id=?`, 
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


const deleteShop = (req, res) => {
    const { id } = req.params

    db.query(`DELETE FROM shop WHERE id=?`, [id], (error, results) => {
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
    createShop,
    getShop,
    patchShop,
    deleteShop,
}
