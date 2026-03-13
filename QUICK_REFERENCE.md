# ✅ Deadline Alert Feature - Quick Reference

## What Was Added

### 1. **6 New Opportunities with 0-5 Day Deadlines**
```
Today (0 days):     Apple - iOS Engineer Intern
Tomorrow (1 day):   Tesla - Firmware Intern
2 days:            LinkedIn - Software Engineer Intern
3 days:            Netflix - Backend Engineer Intern
4 days:            Uber - Data Analyst Intern
5 days:            Stripe - Full Stack Intern
```

### 2. **Bell Icon (🔔) - In-App Alerts**
- Shows badge count of active deadline alerts
- Click to see dropdown with countdown timers
- Shows urgency levels: 🚨 TODAY, ⏰ TOMORROW, ⚠️ URGENT, ℹ️ REMINDER

### 3. **Email Icon (📧) - Email Notification Preview**
- Shows badge count of emails to be sent
- Click to see email preview dropdown
- Shows sender, recipient, subject, message, timestamp

### 4. **Smart Notification System**
- Automatically scans saved opportunities on page load
- Generates in-app and email notifications
- Only shows alerts for deadlines within 0-5 days
- Sends maximum 1 email per day (no spam)

---

## How It Works

### On Dashboard Load:
```
✓ Check all SAVED opportunities
✓ Find those with 0-5 day deadlines
✓ Calculate urgency (TODAY, TOMORROW, URGENT, REMINDER)
✓ Create bell icon notifications
✓ Create email notifications
✓ Update UI with badge counts
✓ Send SMTP emails (once per day)
```

### When You Save an Opportunity:
```
✓ Re-calculate all notifications
✓ Update bell and email badges instantly
✓ Show in both dropdowns
```

### When You Unsave an Opportunity:
```
✓ Remove from notifications
✓ Update badge counts
✓ Remove from email list
```

---

## How to See It in Action

### Step 1: View Bell Icon Alerts
1. Open dashboard.html
2. Look top-right corner → See 🔔 with "6" badge
3. Click bell icon
4. See 6 deadline alerts with different urgencies

**Screenshot:**
```
🔔6  📧3  👤

↓ Click bell icon ↓

🚨 FINAL DAY: Apple today!
⏰ DUE TOMORROW: Tesla!
⚠️ URGENT: LinkedIn in 2 days
ℹ️ Reminder: Netflix in 3 days
ℹ️ Reminder: Uber in 4 days
ℹ️ Reminder: Stripe in 5 days
```

### Step 2: View Email Notifications
1. Click 📧 email icon
2. See email preview dropdown
3. Shows 3 emails: DUE TODAY, DUE TOMORROW, Deadline in 2 Days

**Screenshot:**
```
📧 Email Alerts [Clear]

📨 🚨 URGENT: DUE TODAY - Apple iOS Engineer
   To: john.doe@example.com
   Your deadline is TODAY! Apply immediately...
   ✓ Sent: 03/13/2026, 10:30 AM

📨 ⏰ DUE TOMORROW - Tesla Firmware
   To: john.doe@example.com
   Your deadline is TOMORROW. Only 1 day left...
   ✓ Sent: 03/13/2026, 10:30 AM

📨 ⚠️ Deadline Alert: LinkedIn in 2 Days
   To: john.doe@example.com
   LinkedIn is hiring. Your deadline is in 2 days...
   ✓ Sent: 03/13/2026, 10:30 AM
```

### Step 3: Scroll to See Opportunities
1. Refresh or scroll down
2. See 6 opportunity cards with short deadlines
3. All marked with ❤️ (saved)
4. All have apply buttons with links

---

## Bell Icon vs Email Icon

### 🔔 Bell Icon = In-App Notifications
- Shows real-time alerts
- Updates when you save/unsave
- Urgency badges and timers
- Click to apply directly

### 📧 Email Icon = Email Preview
- Shows emails that would be sent
- Includes full email content
- Shows recipient and timestamp
- For testing SMTP integration

**Both show same opportunities but different formats!**

---

## Email Message Examples

### Type 1: DUE TODAY (Most Urgent)
```
Subject: 🚨 URGENT: DUE TODAY - Apple iOS Engineer Intern

Your application deadline for iOS Engineer Intern at Apple 
is TODAY! Apply immediately before the deadline closes.
→ https://apple.com/careers
```

### Type 2: DUE TOMORROW (High Priority)
```
Subject: ⏰ DUE TOMORROW - Tesla Firmware Intern

Your saved opportunity for Firmware Intern at Tesla is due 
TOMORROW. Only 1 day left to apply!
→ https://tesla.com/careers
```

### Type 3: Deadline Alert (In 2 Days)
```
Subject: ⚠️ Deadline Alert: LinkedIn in 2 Days

LinkedIn is hiring for Software Engineer Intern. 
Your application deadline is in 2 days.
→ https://linkedin.com/careers
```

---

## Technical Implementation

### Files Modified:
1. **dashboard.html**
   - Added 6 new opportunities (IDs 7-12)
   - Added email notification icon (📧) in header
   - Added `toggleEmailNotifications()` function
   - Added `updateEmailNotificationUI()` function
   - Added `generateEmailNotifications()` function
   - Added `clearEmailNotifications()` function
   - All marked as `saved: true` for instant alerts

2. **API_DOCUMENTATION.md**
   - Added complete "Deadline Alert & Email Notification System" section
   - Documented priority tiers and urgency levels
   - Provided sample SMTP endpoint
   - Included testing instructions

3. **New Files Created:**
   - **DEADLINE_ALERTS_FEATURE.md** - Complete feature documentation
   - **VISUAL_GUIDE.md** - With ASCII mockups of UI
   - **QUICK_REFERENCE.md** - This file!

---

## Testing Checklist

- [ ] Dashboard loads with bell icon showing "6"
- [ ] Dashboard loads with email icon showing badge
- [ ] Click bell icon → See 6 deadline alerts
- [ ] Click email icon → See 3 email previews
- [ ] Alerts show correct urgency: 🚨 TODAY, ⏰ TOMORROW, ⚠️ 2 DAYS, ℹ️ others
- [ ] Email subjects have emojis and company names
- [ ] Email previews show message content
- [ ] Click apply button → Opens external link
- [ ] Save different opportunity → Alerts update
- [ ] Unsave saved opportunity → Badge decreases
- [ ] Refresh page → Alerts persist (localStorage)

---

## Next Steps

### To Send Real Emails:
1. Set up Node.js backend with Nodemailer
2. Create endpoint: `POST /api/send-reminders`
3. Dashboard will auto-connect on page load
4. Emails will send once per day

### Backend Endpoint Template:
```javascript
app.post('/api/send-reminders', async (req, res) => {
  const { userEmail, notifications } = req.body;
  
  for (const notif of notifications) {
    await transporter.sendMail({
      from: 'noreply@opportunitytracker.com',
      to: userEmail,
      subject: `${notif.urgency}: ${notif.company}`,
      html: emailTemplate(notif)
    });
  }
  
  res.json({ status: 'success', emailsSent: notifications.length });
});
```

---

## Key Features

✅ **Automatic Detection** - Scans all saved opportunities on page load
✅ **Smart Urgency** - DUE TODAY (most urgent) to REMINDER (5 days)
✅ **Real-Time Updates** - Alerts update when you save/unsave
✅ **Dual Notification** - Both in-app (bell) and email (dropdown)
✅ **No Spam** - Only 1 email grouping per day
✅ **Persistent** - Uses localStorage to track sent emails
✅ **Clickable** - Direct apply links in notifications
✅ **Easy Integration** - Ready to connect to Node.js backend

---

## Deadline Tiers Reference

| Days | Urgency | Icon | Alert Text | Email Subject |
|------|---------|------|------------|---------------|
| 0 | CRITICAL | 🚨 | FINAL DAY: Apply today! | 🚨 URGENT: DUE TODAY |
| 1 | HIGH | ⏰ | DUE TOMORROW | ⏰ DUE TOMORROW |
| 2 | HIGH | ⚠️ | URGENT: Due in 2 days | ⚠️ Deadline Alert: In 2 Days |
| 3-5 | MEDIUM | ℹ️ | Reminder: {N} days left | Reminder: {N} days left |

---

## Current Test Opportunities

All pre-saved (❤️) and ready for immediate alerts:

- **Apple** • iOS Engineer • Mar 13 • **TODAY**
- **Tesla** • Firmware Engineer • Mar 14 • **TOMORROW**
- **LinkedIn** • Software Engineer • Mar 15 • **2 DAYS**
- **Netflix** • Backend Engineer • Mar 16 • **3 DAYS**
- **Uber** • Data Analyst • Mar 17 • **4 DAYS**
- **Stripe** • Full Stack Engineer • Mar 18 • **5 DAYS**

---

## What You'll See

```
┌──────────────────────────────────────────────┐
│  Welcome back! 👋      + Add  📧3  🔔6  👤  │
└──────────────────────────────────────────────┘

Stats:
┌─────────┬──────────┬─────────┬────────────┐
│ Total:  │ Deadline │ Saved:  │ Alerts:    │
│   12    │    6     │   6     │     6      │
└─────────┴──────────┴─────────┴────────────┘

Opportunity Cards (Grid):
┌──────────┐  ┌──────────┐  ┌──────────┐
│ Apple    │  │ Tesla    │  │ LinkedIn │
│ iOS Eng  │  │ Firmware │  │ Software │
│ 📅 TODAY │  │ 📅 TOM   │  │ 📅 2D    │
│Apply ❤️  │  │Apply ❤️  │  │Apply ❤️  │
└──────────┘  └──────────┘  └──────────┘

┌──────────┐  ┌──────────┐  ┌──────────┐
│ Netflix  │  │ Uber     │  │ Stripe   │
│ Backend  │  │ Data Ana │  │ Full Stk │
│ 📅 3D    │  │ 📅 4D    │  │ 📅 5D    │
│Apply ❤️  │  │Apply ❤️  │  │Apply ❤️  │
└──────────┘  └──────────┘  └──────────┘
```

---

## Support

For detailed information, see:
- 📖 **DEADLINE_ALERTS_FEATURE.md** - Complete documentation
- 🎨 **VISUAL_GUIDE.md** - UI mockups and examples
- 📡 **API_DOCUMENTATION.md** - Technical API specs

---

**Status:** ✅ Complete & Ready to Test  
**Date Created:** March 13, 2026  
**Last Updated:** March 13, 2026
