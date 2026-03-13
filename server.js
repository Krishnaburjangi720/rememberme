require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const cron = require('node-cron');

const app = express();
app.use(express.json());
app.use(cors());

// Serve static files from the current directory
app.use(express.static(__dirname));

// Configure Nodemailer transporter using Gmail App Password
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
});

/**
 * Advanced Email Templates
 */
const templates = {
    urgent: (notif) => `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #ff4757;">${notif.icon} ${notif.message}</h2>
            <p>Your application deadline for <strong>${notif.role}</strong> at <strong>${notif.company}</strong> is quickly approaching.</p>
            <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #ff4757; margin: 20px 0;">
                <p style="margin: 0;"><strong>Deadline:</strong> ${new Date(notif.deadline).toLocaleDateString()}</p>
            </div>
            <p>Please ensure you complete and submit your application.</p>
            <div style="margin-top: 25px;">
                <a href="${notif.applyLink}" style="display: inline-block; padding: 12px 24px; background-color: #ff4757; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">Apply Now →</a>
            </div>
        </div>
    `,
    standard: (notif) => `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #00d4ff;">${notif.icon} ${notif.message}</h2>
            <p>This is a reminder that your application for <strong>${notif.role}</strong> at <strong>${notif.company}</strong> is due soon.</p>
            <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #00d4ff; margin: 20px 0;">
                <p style="margin: 0;"><strong>Deadline:</strong> ${new Date(notif.deadline).toLocaleDateString()}</p>
            </div>
            <p>You still have time, but don't leave it to the last minute!</p>
            <div style="margin-top: 25px;">
                <a href="${notif.applyLink}" style="display: inline-block; padding: 12px 24px; background-color: #00d4ff; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">Apply Now →</a>
            </div>
        </div>
    `,
    tomorrow: (notif) => `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #ff9f43;">${notif.icon} ${notif.message}</h2>
            <p>Your application for <strong>${notif.role}</strong> at <strong>${notif.company}</strong> is due tomorrow.</p>
            <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #ff9f43; margin: 20px 0;">
                <p style="margin: 0;"><strong>Deadline:</strong> ${new Date(notif.deadline).toLocaleDateString()}</p>
            </div>
            <p>Submit your application as soon as possible!</p>
            <div style="margin-top: 25px;">
                <a href="${notif.applyLink}" style="display: inline-block; padding: 12px 24px; background-color: #ff9f43; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">Apply Now →</a>
            </div>
        </div>
    `,
    today: (notif) => `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #ff9f43;">${notif.icon} ${notif.message}</h2>
            <p>Today is the final day to apply for <strong>${notif.role}</strong> at <strong>${notif.company}</strong>!</p>
            <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #ff9f43; margin: 20px 0;">
                <p style="margin: 0;"><strong>Deadline:</strong> ${new Date(notif.deadline).toLocaleDateString()}</p>
            </div>
            <p>Submit your application immediately to be considered.</p>
            <div style="margin-top: 25px;">
                <a href="${notif.applyLink}" style="display: inline-block; padding: 12px 24px; background-color: #ff9f43; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">Apply Now →</a>
            </div>
        </div>
    `,
    loginAlert: (name) => `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <h2 style="color: #00d4ff;">New Login Alert 🔔</h2>
            <p>Hi <strong>${name}</strong>,</p>
            <p>We noticed a successful login to your RememberMe Dashboard account just now.</p>
            <div style="background: #f8f9fa; padding: 15px; margin: 20px 0; border-radius: 8px;">
                <p style="margin: 5px 0;"><strong>Time:</strong> ${new Date().toLocaleString()}</p>
            </div>
            <p style="font-size: 0.9em; color: #666;">If this was you, you can safely ignore this email. If you did not log in, please reset your password immediately.</p>
        </div>
    `
};

/**
 * Route: Send Login Alert
 */
app.post('/api/send-login-alert', async (req, res) => {
    try {
        const { email, name } = req.body;

        if (!email) {
            return res.status(400).json({ error: "Missing email address." });
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Security Alert: New Login to RememberMe',
            html: templates.loginAlert(name || 'User')
        };

        await transporter.sendMail(mailOptions);
        console.log(`Login alert sent to ${email}`);
        res.json({ success: true, message: 'Login alert sent.' });

    } catch (error) {
        console.error('Error sending login alert:', error);
        res.status(500).json({ error: 'Failed to send login alert' });
    }
});

/**
 * Route: Trigger SMTP Notifications
 * Accepts { userEmail, notifications: [{ company, role, deadline, urgency }] }
 */
app.post('/api/send-reminders', async (req, res) => {
    try {
        const { userEmail, notifications } = req.body;

        if (!userEmail || !notifications || !Array.isArray(notifications)) {
            return res.status(400).json({ error: "Missing userEmail or notifications array." });
        }

        let emailsSent = 0;

        for (const notif of notifications) {
            let htmlContent = '';
            let subjectLine = `${notif.icon} ${notif.message}`;

            if (notif.urgency === 'urgent') {
                htmlContent = templates.urgent(notif);
            } else if (notif.urgency === 'standard') {
                htmlContent = templates.standard(notif);
            } else if (notif.urgency === 'tomorrow') {
                htmlContent = templates.tomorrow(notif);
            } else if (notif.urgency === 'today') {
                htmlContent = templates.today(notif);
            } else {
                continue; // Skip unknown urgency types
            }

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: userEmail,
                subject: subjectLine,
                html: htmlContent
            };

            await transporter.sendMail(mailOptions);
            emailsSent++;
        }

        res.json({ success: true, message: `Sent ${emailsSent} reminder emails.` });

    } catch (error) {
        console.error('Error sending emails:', error);
        res.status(500).json({ error: 'Failed to send emails' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
    
    // Schedule a task to run every day at 08:34 AM
    cron.schedule('34 8 * * *', () => {
        console.log('Running daily deadline check at 08:34 AM...');
        // To implement this fully server-side, the server would need access to the opportunities database.
        // For now, Since opportunities are stored in localStorage on the client-side, 
        // the server must rely on the client pushing the payload.
        // We will leave this log here to verify the cron is working.
    }, {
        scheduled: true,
        timezone: "Asia/Kolkata" // GMT+5:30
    });
});
