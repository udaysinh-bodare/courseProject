const pool = require("../config/db");
const { createuser, registerstudent, allusers } = require("../services/auth.services");
const { getCourseDetailsql } = require("../services/courses.services");
const crypto = require("crypto-js");
const nodemailer = require("nodemailer");
const {
  changePasswordsql,
  myCoursessql,
  myCourseandvediosql,
  course_desc_sql
} = require("../services/student.services");

// REGISTER TO COURSE

// REGISTER TO COURSE
function registerToCourse(req, res) {
  const { name, email, password, course_id, mobile_no } = req.body;

  // Validate required fields
  if (!name || !email || !password || !course_id || !mobile_no) {
    return res.status(400).send({
      status: "ERROR",
      message: "Missing required fields"
    });
  }

  // Check whether course exists and is active
  pool.query(getCourseDetailsql, [course_id], (err, rows) => {
    if (err) {
      console.error("COURSE CHECK ERROR:", err.code, err.sqlMessage);
      return res.status(500).send({
        status: "ERROR",
        message: "Database error"
      });
    }

    if (!rows.length) {
      return res.status(404).send({
        status: "ERROR",
        message: "Course not found"
      });
    }

    // Check course expiry
    if (new Date(rows[0].end_date) < new Date()) {
      return res.status(400).send({
        status: "ERROR",
        message: "This course has expired"
      });
    }

    // Hash password
    const hash = crypto.SHA256(password).toString();

    // Check whether user already exists
    pool.query(allusers, [email], (err, result) => {
      if (err) {
        console.error("CHECK USER DB ERROR:", err.code, err.sqlMessage);
        return res.status(500).send({
          status: "ERROR",
          message: "Database error"
        });
      }

      // New user
      if (result.length === 0) {
        pool.query(
          createuser,
          [email, hash, "student"],
          (err) => {
            if (err) {
              console.error("CREATE USER DB ERROR:", err.code, err.sqlMessage);
              return res.status(500).send({
                status: "ERROR",
                message: "Failed to create user"
              });
            }

            // Register student for course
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
          }
        );
      }

      // Existing user
      else {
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
  });
}


// CHANGE PASSWORD
function changePassword(req, res) {
  const { password } = req.body;
  const email = req.user?.email;



  if (!password) {
    return res.status(400).send({
      status: "ERROR",
      message: "Password is required"
    });
  }

  if (!email) {
    return res.status(401).send({
      status: "ERROR",
      message: "Unauthorized"
    });
  }

  const hash = crypto.SHA256(password).toString();

  pool.query(changePasswordsql, [hash, email], (err) => {
    if (err) {
      return res.status(500).send({
        status: "ERROR",
        message: "Failed to change password"
      });
    }

    return res.send({
      status: "SUCCESS",
      message: "Password changed successfully"
    });
  });
}

// MY COURSES
function myCourses(req, res) {
  const email = req.user?.email;

  if (!email) {
    return res.status(401).send({
      status: "ERROR",
      message: "Unauthorized"
    });
  }

  pool.query(myCoursessql, [email], (err, data) => {
    if (err) {
      return res.status(500).send({
        status: "ERROR",
        message: "Failed to fetch courses"
      });
    }

    return res.send({
      status: "SUCCESS",
      message: "Courses fetched successfully",
      data: data
    });
  });
}

function myCourseDescription(req, res) {
  const email = req.user?.email;
  const sql = course_desc_sql
  pool.query(sql, [email], (error, data) => {
    if (error) {
      return res.status(500).send({
        status: "ERROR",
        message: "Failed to fetch courses",
        error: error
      });
    }
    return res.send({
      status: "SUCCESS",
      message: "Courses fetched successfully",
      data: data
    });
  })
}

// MY COURSES AND VIDEOS
function myCoursesandvedio(req, res) {
  const email = req.user?.email;

  if (!email) {
    return res.status(401).send({
      status: "ERROR",
      message: "Unauthorized"
    });
  }

  pool.query(myCourseandvediosql, [email], (err, result) => {
    if (err) {
      return res.status(500).send({
        status: "ERROR",
        message: "Failed to fetch courses and videos"
      });
    }

    return res.send({
      status: "SUCCESS",
      message: "Courses and videos fetched successfully",
      result
    });
  });
}

async function SendEmail(req, res) {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "sunbeaminternship@gmail.com",
        pass: "luzd guqr qayx pwel"
      }
    });

    const mailOptions = {
      from: "sunbeaminternship@gmail.com",
      replyTo: email,
      to: "sunbeaminternship@gmail.com",
      subject: "New Contact Us Message",
      html: `
        <h3>New Message from Student</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Message sent successfully" });

  } catch (err) {
    console.error("EMAIL ERROR:", err);
    res.status(500).json({ success: false, message: "Email not sent" });
  }
}
 


module.exports = {
  registerToCourse,
  changePassword,
  myCourses,
  myCoursesandvedio,
  myCourseDescription,
  SendEmail
};
