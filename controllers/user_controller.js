const db = require('../config/db.config');
const { hashPassword } = require('../utils/crypt');




const createUser = (req, res) => {
  const { email } = req.body

  const hashedpass = hashPassword(req.body.password)

  const data = [
    req.body.name,
    req.body.phone_number,
    req.body.email,
    hashedpass,
    req.body.is_active,
    req.body.role,
    req.body.address
  ]

  if (email) {
    const checkGmailQuery = `SELECT email FROM user WHERE email=?`
    db.query(checkGmailQuery, [email], (error, results) => {
      if (results.length > 0) {
        return res.status(400).json({
          message: 'usere already exists',
          error: 'error'
        })
      }
    })
  }


  const query = `INSERT INTO user 
    ( name, phone_number, email, password, is_active, role, address)
    VALUES (?,?,?,?,?,?,?)`

  db.query(query, data, (error, results) => {
    if (error) {
      console.log(error);

      console.log("error in adding new user");

      return res.status(500).json({
        message: "Error adding new User",
        error: "Internal Server Error",
      });
    }
    console.log(results);
    res.status(201).json({
      statusCode: 201,
      message: "New user added",
      id: results.insertId,
    });
  }
  );
};



const getUser = (req, res) => {
  const query = `SELECT * from user`

  db.query(query, (error, results) => {
    if (error) {
      console.log(error);

      console.log("error in getting user");

      return res.status(500).json({
        message: "Error getting User",
        error: "Internal Server Error",
      });
    }
    console.log(results);
    res.status(201).json({
      statusCode: 201,
      message: "user were gotten",
      result: [results],
    })
  })
}


const updateUser = (req, res) => {
  const { email, ...rest } = req.body

  const query = ` UPDATE user SET name=?, address=?, phone_number=? WHERE email=?`

  db.query(query, [rest.name, rest.address, rest.phone_number, email], (error, results) => {

    if (error) {
      console.log(error);

      console.log("error in updateting user");

      return res.status(500).json({
        message: "Error updateting User",
        error: "Internal Server Error",
      });
    }

    console.log(results);
    res.status(201).json({
      statusCode: 201,
      message: "user were updated",
      result: results,
    })
  })
}


const deleteUser = (req, res) => {
  const { id } = req.params
  db.query(
    `DELETE FROM user WHERE id = ?`, [id],
    (error, results) => {
      if (error)
        return res
          .status(500)
          .json({ message: "Error deleting user" });
      res.json({
        statusCode: 200,
        message: " deleted successfully",
        affected: results.affectedRows,
      });
    }
  );
};





module.exports = {
  createUser,
  getUser,
  updateUser,
  deleteUser
}