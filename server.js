require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post('/send-email', (req, res) => {
    const { name, country, 'project-description': projectDescription, contact } = req.body;

    const transporter = nodemailer.createTransport({
        service: 'yahoo',
        auth: {
            user: 'ahmad_z.fayaz@yahoo.com',
            pass: process.env.YAHOO_APP_PASSWORD
        }
    });

    const mailOptions = {
        from: 'ahmad_z.fayaz@yahoo.com',
        to: 'ahmad_z.fayaz@yahoo.com',
        subject: 'New Consultation Request',
        html: `
            <h2>New Consultation Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Country:</strong> ${country}</p>
            <p><strong>Project Description:</strong> ${projectDescription}</p>
            <p><strong>Contact:</strong> ${contact}</p>
        `
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            res.status(500).send('Error sending email');
        } else {
            console.log('Email sent:', info.response);
            res.status(200).send('Email sent successfully');
        }
    });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});