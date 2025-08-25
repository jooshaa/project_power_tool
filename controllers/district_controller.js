
const db = require('../config/db.config')


const createDistrict = (req, res) => {
    const { name } = req.body

    const query = `INSERT INTO district (name) values (?)`

    db.query(query, [name],
        (error, results) => {
            if (error) {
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

const getDistrict = (req, res) => {

    db.query(`SELECT * FROM district`, (error, results) => {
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

const patchDistrict = (req, res) => {
    const { name } = req.body
    const { id } = req.params

    db.query(`UPDATE district SET name=? WHERE id=?`, [name, id], (error, results) => {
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


const deleteDistrict = (req, res)=>{
    const {id} = req.params

    db.query(`DELETE FROM district WHERE id=?`, [id], (error, results)=>{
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
    createDistrict,
    getDistrict,
    patchDistrict,
    deleteDistrict,
}
