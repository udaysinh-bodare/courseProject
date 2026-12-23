const pool = require("../config/db");
const { createuser, registerstudent, allusers } = require("../services/auth.services");
const crypto = require("crypto-js");
const nodemailer = require("nodemailer");
const {
  changePasswordsql,
  myCoursessql,
  myCourseandvediosql,
  course_desc_sql
} = require("../services/student.services");

// REGISTER TO COURSE

function registerToCourse(req, res) {
  const { name, email, password, course_id, mobile_no } = req.body;

  if (!name || !email || !password || !course_id || !mobile_no) {
    return res.status(400).send({
      status: "ERROR",
      message: "Missing required fields"
    });
  }

  const hash = crypto.SHA256(password).toString();

  pool.query(allusers, [email], (err, result) => {
    if (err) {
      console.error("CHECK USER DB ERROR:", err.code, err.sqlMessage);
      return res.status(500).send({
        status: "ERROR",
        message: "Database error"
      });
    }

    // USER DOES NOT EXIST
    if (result.length === 0) {
      pool.query(createuser, [email, hash, "student"], (err) => {
        if (err) {
          console.error("CREATE USER DB ERROR:", err.code, err.sqlMessage);
          return res.status(500).send({
            status: "ERROR",
            message: "Failed to create user"
          });
        }

        pool.query(
          registerstudent,
          [name, email, course_id, mobile_no],
          (err, results) => {
            if (err) {
              console.error("NEW STUDENT REGISTRATION DB ERROR:", {
                code: err.code,
                errno: err.errno,
                sqlMessage: err.sqlMessage
              });

              return res.status(500).send({
                status: "ERROR",
                message: "Failed to register student"
              });
            }

            return res.status(201).send({
              status: "SUCCESS",
              message: "User registered to course successfully",
              reg_no: results.insertId
            });
          }
        );
      });
    } else {
      // USER ALREADY EXISTS
      pool.query(
        registerstudent,
        [name, email, course_id, mobile_no],
        (err, results) => {
          if (err) {
            console.error("EXISTING STUDENT REGISTRATION DB ERROR:", {
              code: err.code,
              errno: err.errno,
              sqlMessage: err.sqlMessage
            });

            return res.status(500).send({
              status: "ERROR",
              message: "Registration failed. Please try again."
            });
          }

          return res.status(201).send({
            status: "SUCCESS",
            message: "You have successfully registered for the course.",
            reg_no: results.insertId
          });
        }
      );
    }
  });
}
