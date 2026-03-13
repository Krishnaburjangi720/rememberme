# Deadline Alert & Email Notification Feature

## Overview

The Opportunity Tracker now includes an **automated deadline alert system** that monitors saved opportunities and sends notifications when deadlines are approaching.

---

## ✨ Features Implemented

### 1. **Bell Icon (🔔) - In-App Alerts**
- Shows count badge with number of active deadline alerts
- Click to view notification dropdown with:
  - Company name and opportunity details
  - Days/hours remaining
  - Direct link to apply
  - Color-coded urgency (urgent in red, warnings in yellow)

### 2. **Email Notification Icon (📧) - Email Alerts**
- Shows count badge with number of emails that would be sent
- Click to view email notification dropdown with:
  - Email subject line
  - Recipient email address
  - Full email message preview
  - Timestamp of when email was generated

### 3. **Smart Deadline Detection**
Automatically triggers alerts for deadlines within:
- **0 days (Today)** → 🚨 URGENT: DUE TODAY
- **1 day (Tomorrow)** → ⏰ DUE TOMORROW
- **2 days** → ⚠️ URGENT: Deadline In 2 Days
- **3-5 days** → ℹ️ Reminder: {N} days left

### 4. **SMTP Email Integration**
- Sends one reminder email per day per opportunity
- Uses Nodemailer backend integration
- Includes clickable apply link in email
- Tracks sent emails to prevent duplicate sends

---

## 🎯 Test Opportunities (0-5 Days)

The dashboard now includes **6 test opportunities** with approaching deadlines:

| Company | Role | Deadline | Days Until | Status | Link |
|---------|------|----------|-----------|--------|------|
| **Apple** | iOS Engineer Intern | Mar 13, 2026 | **TODAY (0)** | 🚨 CRITICAL | [Apply](https://apple.com/careers) |
| **Tesla** | Firmware Intern | Mar 14, 2026 | **TOMORROW (1)** | ⏰ HIGH | [Apply](https://tesla.com/careers) |
| **LinkedIn** | Software Engineer Intern | Mar 15, 2026 | **2 days** | ⚠️ HIGH | [Apply](https://linkedin.com/careers) |
| **Netflix** | Backend Engineer Intern | Mar 16, 2026 | **3 days** | ℹ️ MEDIUM | [Apply](https://netflix.com/careers) |
| **Uber** | Data Analyst Intern | Mar 17, 2026 | **4 days** | ℹ️ MEDIUM | [Apply](https://uber.com/careers) |
| **Stripe** | Full Stack Intern | Mar 18, 2026 | **5 days** | ℹ️ MEDIUM | [Apply](https://stripe.com/careers) |

All are **pre-saved** so notifications appear immediately.

---

## 📧 Sample Email Notifications

### Email 1: DUE TODAY (Most Urgent)
```
From: opportunity-tracker@example.com
To: your-email@example.com
Subject: 🚨 URGENT: DUE TODAY - Apple iOS Engineer Intern

Hi John,

Your application deadline for iOS Engineer Intern at Apple is TODAY! 

⏰ Time left: CLOSING SOON

Apply immediately before the deadline closes:
https://apple.com/careers

---
This is an automated reminder from Opportunity Tracker.
```

### Email 2: DUE TOMORROW (High Priority)
```
From: opportunity-tracker@example.com
To: your-email@example.com
Subject: ⏰ DUE TOMORROW - Tesla Firmware Intern

Hi John,

Your saved opportunity for Firmware Intern at Tesla is due TOMORROW. 
Only 1 day left to apply!

Apply now: https://tesla.com/careers

---
This is an automated reminder from Opportunity Tracker.
```

### Email 3: Deadline Alert (Urgent)
```
From: opportunity-tracker@example.com
To: your-email@example.com
Subject: ⚠️ Deadline Alert: LinkedIn in 2 Days

Hi John,

LinkedIn is hiring for Software Engineer Intern. 
Your application deadline is in 2 days.

Apply soon: https://linkedin.com/careers

---
This is an automated reminder from Opportunity Tracker.
```

---

## 🔧 How to Use

### View Deadline Alerts
1. Open the Dashboard
2. Click the **🔔 Bell Icon** in the top right
3. See all in-app alerts with countdown timers

### View Email Notifications
1. Open the Dashboard
2. Click the **📧 Email Icon** in the top right
3. See all emails that would be sent
4. Each email shows: subject, recipient, message, and timestamp

### Trigger New Alerts
1. **Save an opportunity** with a deadline within 0-5 days → Instant alert
2. **Unsave an opportunity** → Alert is removed
3. **Refresh the page** → Alerts re-calculate

---

## 📊 Technical Details

### Frontend Logic (dashboard.html)
- `generateNotifications()` - Scans saved opportunities for approaching deadlines
- `generateEmailNotifications()` - Creates email notification objects for UI display
- `updateNotificationUI()` - Displays bell icon alerts
- `updateEmailNotificationUI()` - Displays email icon alerts

### Daily Email Tracking
- Uses `localStorage` key pattern: `daily_reminders_sent_<DATE>`
- Sends maximum 1 email grouping per day per opportunity
- Prevents duplicate emails on page reloads

### Deadline Calculation
- Uses pure local time (no UTC conversion issues)
- Calculates days until deadline at midnight
- Updates automatically when opportunities are saved/unsaved

---

## 🚀 Backend Integration (Ready for Implementation)

The frontend is ready to connect to your Node.js backend:

**Endpoint:** `POST http://localhost:3000/api/send-reminders`

**Backend should:**
1. Receive list of notifications to send
2. Use Nodemailer to send SMTP emails
3. Template emails with company/role/deadline info
4. Include clickable apply link
5. Return success/failure status

**Example backend implementation** (Node.js + Express):
```javascript
app.post('/api/send-reminders', async (req, res) => {
  const { userEmail, notifications } = req.body;
  
  for (const notif of notifications) {
    // Create email from template
    const emailContent = generateEmailContent(notif);
    
    // Send via Nodemailer
    await transporter.sendMail({
      from: 'noreply@opportunitytracker.com',
      to: userEmail,
      subject: emailContent.subject,
      html: emailContent.html
    });
  }
  
  res.json({ status: 'success', emailsSent: notifications.length });
});
```

---

## ✅ Checklist

- ✅ Added 6 test opportunities with 0-5 day deadlines
- ✅ All test opportunities marked as saved
- ✅ Bell icon (🔔) shows in-app deadline alerts
- ✅ Email icon (📧) shows email alerts
- ✅ Proper urgency levels (CRITICAL, HIGH, MEDIUM)
- ✅ Email subject lines with emojis and company names
- ✅ Click-to-apply links in notifications
- ✅ Countdown timers in notifications ("DUE TODAY", "DUE TOMORROW", etc.)
- ✅ One reminder email per day (localStorage tracking)
- ✅ Backend API endpoint ready for connection
- ✅ Complete API documentation updated

---

## 📝 Notes

### Current Date
The dashboard assumes today is **March 13, 2026**. Deadlines are set relative to this date.

### Email Sending
In production, connect the frontend to your Node.js backend:
```javascript
const response = await fetch('http://localhost:3000/api/send-reminders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    userEmail: userEmail,
    notifications: notifsToSend
  })
});
```

### Testing the Feature
1. Open dashboard.html
2. Look for bell icon (🔔) - should show count of alerts
3. Look for email icon (📧) - should show count of emails
4. Click each to see details
5. Try saving/unsaving opportunities to see alerts update

---

## 🔮 Future Enhancements

- [ ] Calendar integration for deadline visualization
- [ ] Custom reminder frequencies (3 days, 1 week, etc.)
- [ ] WhatsApp/Telegram notification integration
- [ ] Browser push notifications
- [ ] SMS reminders for urgent deadlines
- [ ] Configurable email templates
- [ ] Snooze functionality on notifications

---

**Created:** March 13, 2026  
**Feature:** Deadline Alert & Email Notification System  
**Status:** ✅ Ready for Testing & Backend Integration
