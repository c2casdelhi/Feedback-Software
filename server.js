const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const PORT = 3000;

//GET API
app.get("/", (req, res) => {
    res.send("Feedme C2C Backend Running");
});

//LOGIN API
app.post("/login", (req, res) => {
    const {username, passcode} = req.body;
    const sql = "SELECT * FROM users WHERE username = ? AND passcode = ?";
    db.query(sql, [username, passcode], (err, result) => {
        if (err) {
            res.status(500).send("Server error");
        }

        if (result.length > 0) {
            res.send({success: true});
        } else {
            res.send({success: false});
        }
    });
});

app.post("/addFeedback", (req, res) => {

    const {
        office,
        meeting_date,
        unit_head,
        attendees,
        location,
        feedback_text
    } = req.body;

    const sql = `
        INSERT INTO feedback
        (office, meeting_date, unit_head, attendees, location, feedback_text)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [office, meeting_date, unit_head, attendees, location, feedback_text],
        (err, result) => {

            if (err) {
                console.log(err);
                res.send({ success: false });
            } else {
                res.send({ success: true });
            }

        }
    );

});

app.get("/getFeedback", (req, res) => {

    const office = req.query.office;
    const date = req.query.date;

    const sql = 
        "SELECT * FROM feedback WHERE office=? AND DATE(meeting_date)=?";

    db.query(sql, [office, date], (err, result) => {

        if (err) {
            console.log(err);
            res.send([]);
        } 
        else {
            res.send(result);
        }

    });

});

//listen()
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});