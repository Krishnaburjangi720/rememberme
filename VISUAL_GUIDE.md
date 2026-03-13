# 🎯 Deadline Alert System - Visual Guide

## What You'll See When Opening the Dashboard

### Top Bar with Alert Icons

```
Welcome back! 👋                    [+ Add Opportunity]  📧3  🔔6  👤
                                                         ↑    ↑
                                                    Emails Alerts
```

---

## Bell Icon Click (🔔) - In-App Notifications

### Dropdown View

```
┌─────────────────────────────────────┐
│  🔔 Alerts                          │
│  [Mark all read]                    │
├─────────────────────────────────────┤
│ 🚨 FINAL DAY: Apply to Apple today! │
│    CLOSING SOON                     │
├─────────────────────────────────────┤
│ ⏰ DUE TOMORROW: Tesla application! │
│    1 day left                       │
├─────────────────────────────────────┤
│ ⚠️ URGENT: LinkedIn application due │
│    in 2 days                        │
│    Deadline in 2 days               │
├─────────────────────────────────────┤
│ ℹ️ Reminder for Backend Engineer at │
│    Netflix                          │
│    Deadline in 3 days               │
├─────────────────────────────────────┤
│ ℹ️ Reminder for Data Analyst at     │
│    Uber                             │
│    Deadline in 4 days               │
├─────────────────────────────────────┤
│ ℹ️ Reminder for Full Stack Intern   │
│    at Stripe                        │
│    Deadline in 5 days               │
└─────────────────────────────────────┘
```

**Click any alert to open the apply link in a new tab**

---

## Email Icon Click (📧) - Email Notifications

### Dropdown View

```
┌──────────────────────────────────────┐
│ 📧 Email Alerts        [Clear]       │
├──────────────────────────────────────┤
│ 📨 🚨 URGENT: DUE TODAY - Apple iOS  │
│      Engineer Intern                 │
│    To: john.doe@example.com          │
│    Your application deadline for iOS │
│    Engineer Intern at Apple is TODAY!│
│    Apply immediately before the...   │
│    ✓ Sent: 03/13/2026, 10:30 AM    │
├──────────────────────────────────────┤
│ 📨 ⏰ DUE TOMORROW - Tesla Firmware  │
│      Intern                          │
│    To: john.doe@example.com          │
│    Your saved opportunity for        │
│    Firmware Intern at Tesla is due   │
│    TOMORROW. Only 1 day left...      │
│    ✓ Sent: 03/13/2026, 10:30 AM    │
├──────────────────────────────────────┤
│ 📨 ⚠️ Deadline Alert: LinkedIn in 2  │
│      Days                            │
│    To: john.doe@example.com          │
│    LinkedIn is hiring for Software   │
│    Engineer Intern. Your deadline... │
│    ✓ Sent: 03/13/2026, 10:30 AM    │
└──────────────────────────────────────┘
```

**Email count badge shows total emails that would be sent**

---

## Opportunities Dashboard

### Cards with Saved Opportunities (0-5 Days)

```
┌─────────────────────────────┐   ┌─────────────────────────────┐
│ Apple         [Internship]  │   │ Tesla         [Internship]  │
│ iOS Engineer Intern         │   │ Firmware Intern             │
│ 📅 Mar 13, 2026            │   │ 📅 Mar 14, 2026            │
│ 📌 2nd/3rd year            │   │ 📌 2nd/3rd year            │
├─────────────────────────────┤   ├─────────────────────────────┤
│ [Apply Now →]  ❤️           │   │ [Apply Now →]  ❤️           │
└─────────────────────────────┘   └─────────────────────────────┘

┌─────────────────────────────┐   ┌─────────────────────────────┐
│ LinkedIn      [Internship]  │   │ Netflix      [Internship]   │
│ Software Engineer Intern    │   │ Backend Engineer Intern     │
│ 📅 Mar 15, 2026            │   │ 📅 Mar 16, 2026            │
│ 📌 2nd/3rd year            │   │ 📌 3rd year                │
├─────────────────────────────┤   ├─────────────────────────────┤
│ [Apply Now →]  ❤️           │   │ [Apply Now →]  ❤️           │
└─────────────────────────────┘   └─────────────────────────────┘

┌─────────────────────────────┐   ┌─────────────────────────────┐
│ Uber          [Internship]  │   │ Stripe       [Internship]   │
│ Data Analyst Intern         │   │ Full Stack Intern           │
│ 📅 Mar 17, 2026            │   │ 📅 Mar 18, 2026            │
│ 📌 3rd/4th year            │   │ 📌 2nd/3rd year            │
├─────────────────────────────┤   ├─────────────────────────────┤
│ [Apply Now →]  ❤️           │   │ [Apply Now →]  ❤️           │
└─────────────────────────────┘   └─────────────────────────────┘
```

**All marked with ❤️ (saved) - triggering alerts immediately**

---

## Dashboard Stats

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   📊 Total   │  │ 🔔 Upcoming  │  │ ❤️ Saved    │  │ 📧 Alerts   │
│ Opportunities│  │  Deadlines   │  │    Items     │  │    Today    │
│      12      │  │      6       │  │      6       │  │      6      │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```

---

## Email Preview in Mail Client

### Example Email 1: DUE TODAY (Most Urgent)

```
From:    opportunity-tracker@example.com
To:      john.doe@example.com
Date:    03/13/2026 10:30 AM
Subject: 🚨 URGENT: DUE TODAY - Apple iOS Engineer Intern

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hi John,

Your application deadline for iOS Engineer Intern at Apple 
is TODAY!

⏰ Time left: CLOSING SOON

Apply immediately before the deadline closes:
→→→ https://apple.com/careers

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an automated reminder. You'll only receive one 
reminder per day per opportunity.

Don't miss out! ✨
```

###  Example Email 2: DUE TOMORROW (High Priority)

```
From:    opportunity-tracker@example.com
To:      john.doe@example.com
Date:    03/13/2026 10:30 AM
Subject: ⏰ DUE TOMORROW - Tesla Firmware Intern

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hi John,

Your saved opportunity for Firmware Intern at Tesla is due 
TOMORROW. 

⏳ Only 1 day left to apply!

Apply now: → https://tesla.com/careers

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an automated reminder from Opportunity Tracker.
```

---

## Step-by-Step: How to Test the Feature

### 1. Open Dashboard
```
Open dashboard.html in your browser
↓
Dashboard loads with all opportunities
```

### 2. Check Bell Icon
```
Look at top-right corner
↓
See 🔔 with badge showing "6"
↓
Click bell icon
↓
See dropdown with 6 deadline alerts
```

### 3. Check Email Icon
```
Look at top-right corner (next to bell)
↓
See 📧 with badge showing "3"
↓
Click email icon
↓
See dropdown with email previews:
  ✓ DUE TODAY (Apple)
  ✓ DUE TOMORROW (Tesla)
  ✓ Deadline in 2 Days (LinkedIn)
```

### 4. View Dashboard Cards
```
Scroll down to see opportunities
↓
All 6 short-deadline opportunities show:
  - Company name
  - Role
  - Exact deadline date
  - Apply button
  - Saved (❤️) indicator
```

### 5. Test Interactivity
```
Option A: Save an existing opportunity
  → Alerts update immediately
  → Emails re-generate
  
Option B: Unsave one of the 6
  → It disappears from notifications
  → Email count decreases
  
Option C: Click email in dropdown
  → Opens apply link in new tab
  
Option D: Refresh page
  → Alerts are still there (uses localStorage)
```

---

## Badge Indicators

### Bell Icon Badge (🔔)
- **Color:** Red (#FF4757)
- **Shows:** Number of active deadline alerts
- **Triggers:** When any saved opportunity has 0-5 day deadline
- **Updates:** On page load, when saving/unsaving, when page refreshes

### Email Icon Badge (📧)
- **Color:** Green (#4CAF50)
- **Shows:** Number of emails that would be sent
- **Triggers:** When any saved opportunity has 0-5 day deadline
- **Updates:** On page load, when saving/unsaving, when page refreshes

---

## What Happens Behind the Scenes

```
1. Page Load
   ↓
2. System fetches all opportunities from localStorage
   ↓
3. Scans each SAVED opportunity for deadline
   ↓
4. Calculates days until deadline (comparing to March 13, 2026)
   ↓
5. Groups by urgency:
   - 0 days → CRITICAL (DUE TODAY)
   - 1 day → HIGH (DUE TOMORROW)
   - 2 days → HIGH (URGENT)
   - 3-5 days → MEDIUM (REMINDER)
   ↓
6. Creates notification objects for bell icon
   ↓
7. Creates email notification objects for email icon
   ↓
8. Updates UI: Bell shows "6", Email shows "3"
   ↓
9. Triggers SMTP backend if email not sent today
   ↓
10. Tracks sent state in localStorage to prevent duplicates
```

---

## Current Test Data

| ID | Company | Deadline | Days | Status | Email Subject |
|----|---------|----------|------|--------|---------------|
| 7 | Apple | 03/13/26 | **0** | 🚨 TODAY | 🚨 URGENT: DUE TODAY - Apple iOS Engineer Intern |
| 8 | Tesla | 03/14/26 | **1** | ⏰ TOMORROW | ⏰ DUE TOMORROW - Tesla Firmware Intern |
| 9 | LinkedIn | 03/15/26 | **2** | ⚠️ URGENT | ⚠️ Deadline Alert: LinkedIn in 2 Days |
| 10 | Netflix | 03/16/26 | **3** | ℹ️ REMINDER | Reminder: Netflix (3 days left) |
| 11 | Uber | 03/17/26 | **4** | ℹ️ REMINDER | Reminder: Uber (4 days left) |
| 12 | Stripe | 03/18/26 | **5** | ℹ️ REMINDER | Reminder: Stripe (5 days left) |

All are marked as **saved** (❤️), so they trigger notifications immediately.

---

## Troubleshooting

### Bell icon not showing count
- ✓ Make sure to **save** some opportunities
- ✓ Check if their deadline is within 0-5 days from March 13, 2026

### Email icon not showing
- ✓ Refresh the page
- ✓ Check browser console for errors
- ✓ Verify `localStorage` is enabled

### Notifications disappear after refresh
- ✓ Check if opportunities are still marked as saved
- ✓ Verify deadline is still within 0-5 days

### Emails not sending
- ✓ Check network tab for failed requests to `localhost:3000/api/send-reminders`
- ✓ Verify Node.js backend is running
- ✓ Check that `userEmail` is set in localStorage

---

**Last Updated:** March 13, 2026  
**Feature Status:** ✅ Ready for Testing  
**Next Step:** Connect to Node.js backend for SMTP email sending
