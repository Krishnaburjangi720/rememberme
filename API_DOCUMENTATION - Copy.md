# API Documentation - Opportunity Tracker

**Base URL:** `https://api.opportunitytracker.com/api/v1`

**Version:** 1.0.0

**Last Updated:** March 2026

---

## Table of Contents

1. [Authentication](#authentication)
2. [Users API](#users-api)
3. [Opportunities API](#opportunities-api)
4. [AI Extraction API](#ai-extraction-api)
5. [Saved Opportunities API](#saved-opportunities-api)
6. [Applications API](#applications-api)
7. [Notifications API](#notifications-api)
8. [Error Handling](#error-handling)
9. [Rate Limiting](#rate-limiting)
10. [Webhooks](#webhooks)

---

## Authentication

### JWT Token Flow

```
User Login
    ↓
POST /auth/login
    ↓
Server generates JWT (1 hour) + Refresh Token
    ↓
Client stores JWT in Authorization header
Client stores Refresh Token in httpOnly cookie
    ↓
Include Authorization header in all requests:
Authorization: Bearer <jwt_token>
```

### Token Structure

```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "sub": "user_id_123",
    "email": "john@example.com",
    "role": "user",
    "iat": 1710321600,
    "exp": 1710325200
  },
  "signature": "..."
}
```

---

## Users API

### 1. Register New User

**POST** `/auth/register`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123!",
  "name": "John Doe",
  "college": "IIT Delhi",
  "branch": "CSE",
  "yearOfStudy": 3
}
```

**Validation Rules:**
- `email`: Valid email format, unique
- `password`: Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
- `name`: 2-100 characters
- `branch`: Must be one of: CSE, ECE, ME, CE, EE, BIOTECH, OTHER
- `yearOfStudy`: 1-6

**Response (201 Created):**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe",
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 3600
  }
}
```

**Error Responses:**
```json
{
  "status": "error",
  "message": "Email already registered",
  "code": "EMAIL_EXISTS",
  "statusCode": 409
}
```

---

### 2. Login User

**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe",
    "college": "IIT Delhi",
    "branch": "CSE",
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 3600
  }
}
```

---

### 3. Refresh Access Token

**POST** `/auth/refresh-token`

**Request Headers:**
```
Content-Type: application/json
Cookie: refreshToken=<refresh_token>
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 3600
  }
}
```

---

### 4. Get Current User Profile

**GET** `/users/me`

**Authorization:** Required (Bearer Token)

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe",
    "college": "IIT Delhi",
    "branch": "CSE",
    "yearOfStudy": 3,
    "avatar": "https://cdn.example.com/avatars/123.jpg",
    "bio": "Aspiring software engineer",
    "preferences": {
      "categories": ["Internship", "Job"],
      "roles": ["SWE", "Backend"],
      "emailFrequency": "weekly"
    },
    "educationDetails": {
      "gpa": 8.5,
      "skills": ["Python", "React", "MongoDB"]
    },
    "subscription": {
      "plan": "free",
      "paymentStatus": "active"
    },
    "createdAt": "2026-03-01T10:00:00Z"
  }
}
```

---

### 5. Update User Profile

**PUT** `/users/me`

**Authorization:** Required

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "bio": "Updated bio",
  "avatar": "https://...",
  "preferences": {
    "categories": ["Internship", "Job", "Hackathon"],
    "roles": ["SWE", "DS", "Backend"],
    "emailFrequency": "daily"
  }
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Profile updated successfully",
  "data": {
    "userId": "507f1f77bcf86cd799439011"
  }
}
```

---

### 6. Logout User

**POST** `/auth/logout`

**Authorization:** Required

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Logged out successfully"
}
```

---

## Opportunities API

### 1. Get All Opportunities

**GET** `/opportunities`

**Query Parameters:**
```
GET /opportunities?category=Internship&role=SWE&deadline=soon&page=1&limit=20&sort=-deadline
```

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `category` | string | Filter by category | Internship, Job |
| `role` | string | Filter by role | SWE, DS |
| `company` | string | Filter by company | Google |
| `deadline` | string | Filter by deadline | soon, month, later |
| `branch` | string | Filter by branch | CSE, ECE |
| `location` | string | Filter by location | Bangalore |
| `search` | string | Full-text search | internship |
| `page` | integer | Page number | 1 |
| `limit` | integer | Items per page | 20 |
| `sort` | string | Sort field | -deadline, company |

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "opportunities": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "company": "Google",
        "role": "Software Engineer Intern",
        "category": "Internship",
        "deadline": "2026-04-15T23:59:59Z",
        "location": "Bangalore",
        "jobType": "On-site",
        "stipend": {
          "amount": 150000,
          "currency": "INR",
          "duration": "3 months"
        },
        "eligibility": {
          "branches": ["CSE", "ECE"],
          "minYear": 2,
          "minGPA": 7.0
        },
        "applyLink": "https://google.com/careers",
        "stats": {
          "views": 1250,
          "applications": 340,
          "saves": 450
        },
        "status": "active",
        "createdAt": "2026-03-01T10:00:00Z",
        "isSaved": false
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 1500,
      "pages": 75
    }
  }
}
```

---

### 2. Get Single Opportunity

**GET** `/opportunities/:id`

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "company": "Google",
    "role": "Software Engineer Intern",
    "category": "Internship",
    "description": "Join Google's engineering team...",
    "responsibilities": [
      "Build scalable backend systems",
      "Collaborate with senior engineers"
    ],
    "deadline": "2026-04-15T23:59:59Z",
    "eligibility": {
      "branches": ["CSE", "ECE"],
      "minYear": 2,
      "maxYear": 4,
      "minGPA": 7.0,
      "skills": ["Python", "C++"]
    },
    "applyLink": "https://google.com/careers",
    "stipend": {
      "amount": 150000,
      "currency": "INR",
      "duration": "3 months"
    },
    "location": "Bangalore",
    "jobType": "On-site",
    "duration": "3 months",
    "stats": {
      "views": 1250,
      "applications": 340,
      "saves": 450
    },
    "userApplication": {
      "status": "submitted",
      "appliedAt": "2026-03-10T15:30:00Z"
    },
    "isSaved": true
  }
}
```

---

### 3. Create Opportunity (Admin)

**POST** `/opportunities`

**Authorization:** Required (Admin role)

**Request Body:**
```json
{
  "company": "Microsoft",
  "role": "Data Science Intern",
  "category": "Internship",
  "description": "Join Microsoft's AI team...",
  "deadline": "2026-05-01T23:59:59Z",
  "eligibility": {
    "branches": ["CSE", "ECE"],
    "minYear": 2,
    "minGPA": 7.0,
    "skills": ["Python", "Machine Learning"]
  },
  "applyLink": "https://microsoft.com/careers",
  "stipend": {
    "amount": 120000,
    "currency": "INR",
    "duration": "3 months"
  },
  "location": "Delhi",
  "jobType": "On-site"
}
```

**Response (201 Created):**
```json
{
  "status": "success",
  "message": "Opportunity created successfully",
  "data": {
    "opportunityId": "507f1f77bcf86cd799439013"
  }
}
```

---

## AI Extraction API

### Extract Opportunity from Text

**POST** `/extract/opportunity`

**Authorization:** Required

**Request Body:**
```json
{
  "text": "Google is hiring Summer Interns for 3rd year CSE students. Stipend: 150k/month. Apply before 15 March. Link: https://google.com/careers"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "extracted": {
      "company": "Google",
      "role": "Summer Intern",
      "deadline": "2026-03-15",
      "eligibility": "3rd year CSE students",
      "applyLink": "https://google.com/careers",
      "stipend": "150000"
    },
    "confidenceScores": {
      "company": 0.98,
      "role": 0.95,
      "deadline": 0.92,
      "eligibility": 0.88
    },
    "extractionMethod": "NLP-based entity extraction",
    "suggestedCategory": "Internship",
    "requiresManualReview": false
  }
}
```

**Error Response (400):**
```json
{
  "status": "error",
  "message": "Unable to extract opportunity data. Please fill in details manually.",
  "code": "EXTRACTION_FAILED",
  "statusCode": 400,
  "data": {
    "extractableFields": ["company", "role"],
    "missingFields": ["deadline", "eligibility"]
  }
}
```

---

## Saved Opportunities API

### 1. Get Saved Opportunities

**GET** `/saved`

**Query Parameters:**
```
GET /saved?page=1&limit=20&folder=default&status=saved
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "saved": [
      {
        "_id": "507f1f77bcf86cd799439020",
        "opportunityId": "507f1f77bcf86cd799439012",
        "opportunity": {
          "company": "Google",
          "role": "SWE Intern",
          "deadline": "2026-04-15T23:59:59Z"
        },
        "folder": "default",
        "notes": "Very interested in this role",
        "status": "saved",
        "savedAt": "2026-03-10T15:30:00Z",
        "reminder": {
          "enabled": true,
          "daysBeforeDeadline": 7
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 45
    }
  }
}
```

---

### 2. Save Opportunity

**POST** `/saved/:opportunityId`

**Authorization:** Required

**Request Body:**
```json
{
  "folder": "default",
  "notes": "Interested in this role",
  "reminder": {
    "enabled": true,
    "daysBeforeDeadline": 7
  }
}
```

**Response (201 Created):**
```json
{
  "status": "success",
  "message": "Opportunity saved successfully",
  "data": {
    "savedId": "507f1f77bcf86cd799439020"
  }
}
```

---

### 3. Remove Saved Opportunity

**DELETE** `/saved/:opportunityId`

**Authorization:** Required

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Opportunity removed from saved"
}
```

---

## Applications API

### 1. Get User Applications

**GET** `/applications`

**Query Parameters:**
```
GET /applications?status=submitted&page=1&limit=10&sort=-appliedAt
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "applications": [
      {
        "_id": "507f1f77bcf86cd799439030",
        "opportunityId": "507f1f77bcf86cd799439012",
        "opportunity": {
          "company": "Google",
          "role": "SWE Intern",
          "deadline": "2026-04-15T23:59:59Z"
        },
        "applicationStatus": "submitted",
        "appliedAt": "2026-03-10T15:30:00Z",
        "resumeFileName": "john-doe-resume.pdf",
        "lastUpdated": "2026-03-10T15:30:00Z",
        "timeline": [
          {
            "event": "Application submitted",
            "status": "submitted",
            "timestamp": "2026-03-10T15:30:00Z"
          }
        ]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5
    },
    "summary": {
      "total": 5,
      "submitted": 2,
      "rejected": 1,
      "interview": 1,
      "offer": 1
    }
  }
}
```

---

### 2. Apply to Opportunity

**POST** `/opportunities/:opportunityId/apply`

**Authorization:** Required

**Request Body (Form Data):**
```
Content-Type: multipart/form-data

resume: <file>
coverLetter: "I am interested in this role..."
customAnswers: [
  {
    "questionId": "q1",
    "answer": "I have 2 years of Python experience"
  }
]
```

**Response (201 Created):**
```json
{
  "status": "success",
  "message": "Application submitted successfully",
  "data": {
    "applicationId": "507f1f77bcf86cd799439030",
    "status": "submitted",
    "appliedAt": "2026-03-12T10:15:00Z"
  }
}
```

---

### 3. Update Application Status

**PUT** `/applications/:applicationId`

**Authorization:** Required (Admin or User)

**Request Body:**
```json
{
  "status": "interview",
  "notes": "Interview scheduled for March 15"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Application updated successfully"
}
```

---

## Notifications API

### 1. Get Notifications

**GET** `/notifications`

**Query Parameters:**
```
GET /notifications?unread=true&page=1&limit=20
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "notifications": [
      {
        "_id": "507f1f77bcf86cd799439040",
        "type": "deadline_reminder",
        "title": "Deadline reminder for Google internship",
        "message": "Your saved opportunity 'SWE Intern at Google' has 3 days left",
        "opportunityId": "507f1f77bcf86cd799439012",
        "actionUrl": "/opportunities/507f1f77bcf86cd799439012",
        "isRead": false,
        "createdAt": "2026-03-12T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "unread": 5
    }
  }
}
```

---

## Deadline Alert & Email Notification System

### Overview

When a user saves an opportunity with a deadline within **0-5 days**, the system automatically generates:

1. **Bell Icon Notifications** - In-app alerts shown in the notification dropdown
2. **Email Alerts** - Email notifications sent to the user's registered email address
3. **Priority-Based Messages** - Different urgency levels for different deadline ranges

### Deadline Priority Tiers

| Days Until Deadline | Urgency | Icon | Subject Format | Email Triggered |
|-------------------|---------|------|----------------|-----------------|
| 0 (Today) | CRITICAL | 🚨 | URGENT: DUE TODAY - {Company} {Role} | Yes, SMTP email sent |
| 1 (Tomorrow) | HIGH | ⏰ | DUE TOMORROW - {Company} {Role} | Yes, SMTP email sent |
| 2 | HIGH | ⚠️ | Deadline Alert: {Company} in 2 Days | Yes, SMTP email sent |
| 3-5 | MEDIUM | ℹ️ | Reminder: {Company} ({N} days left) | Yes, reminder email sent |

### Sample Email Notification

```
From: opportunity-tracker@example.com
To: user@example.com
Subject: 🚨 URGENT: DUE TODAY - Apple iOS Engineer Intern

---

Hi John,

Your application deadline for iOS Engineer Intern at Apple is TODAY! 

⏰ Time left: CLOSING SOON

Apply immediately before the deadline closes:
https://apple.com/careers

---

This is an automated reminder. You'll only receive one reminder per day per opportunity.
```

### In-App Bell Icon Alerts

When you open the dashboard, the bell icon (🔔) shows a badge with the number of active alerts. Click it to see:

```
📌 FINAL DAY: Apply to Apple today!
   CLOSING SOON

⏰ DUE TOMORROW: Tesla application!
   1 day left

⚠️ URGENT: LinkedIn application due in 2 days!
   Deadline in 2 days
```

### Email Notification Dropdown (📧)

The new email notification icon shows all SMTP emails that would be sent:

```
📨 Subject: 🚨 URGENT: DUE TODAY - Apple iOS Engineer Intern
   To: user@example.com
   Your application deadline for iOS Engineer Intern at Apple is TODAY! 
   Apply immediately before the deadline closes.
   ✓ Sent: 03/13/2026, 10:30 AM
   
📨 Subject: ⏰ DUE TOMORROW - Tesla Firmware Intern
   To: user@example.com
   Your saved opportunity for Firmware Intern at Tesla is due TOMORROW...
   ✓ Sent: 03/13/2026, 10:30 AM
```

### How It Works

1. **On Page Load**: Dashboard automatically checks all SAVED opportunities for deadlines within 0-5 days
2. **Generate Notifications**: System creates in-app notification objects and email notification objects
3. **Display Bell Icon**: Shows count of active deadline alerts
4. **Display Email Icon**: Shows count of emails to be sent
5. **Send SMTP Emails**: Once per day, emails are sent to user's registered email address
6. **Update UI**: Both icons and dropdowns update with current information

### API Endpoint: Deadline Reminder

**POST** `/api/send-reminders` (Backend Only)

**Request Body:**
```json
{
  "userEmail": "john@example.com",
  "notifications": [
    {
      "id": 7,
      "company": "Apple",
      "role": "iOS Engineer Intern",
      "deadline": "2026-03-13",
      "urgency": "today",
      "diffDays": 0,
      "applyLink": "https://apple.com/careers"
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Successfully sent SMTP reminders to john@example.com",
  "emailsSent": 1,
  "timestamp": "2026-03-13T10:30:00Z"
}
```

### Frontend Implementation Details

The deadline alert system automatically:

✅ Checks deadlines every time the page loads  
✅ Re-checks when you save/unsave opportunities  
✅ Only sends 1 reminder per day (tracked via localStorage)  
✅ Shows different icons for different urgency levels  
✅ Pre-populates user email from localStorage (or default)  
✅ Displays both in-app and email notifications in separate dropdowns  

### Testing Deadline Alerts

**Current opportunities with short deadlines:**

- **Apple** - iOS Engineer Intern → Deadline: Today (Mar 13)
- **Tesla** - Firmware Intern → Deadline: Tomorrow (Mar 14)
- **LinkedIn** - Software Engineer Intern → Deadline: 2 days (Mar 15)
- **Netflix** - Backend Engineer Intern → Deadline: 3 days (Mar 16)
- **Uber** - Data Analyst Intern → Deadline: 4 days (Mar 17)
- **Stripe** - Full Stack Intern → Deadline: 5 days (Mar 18)

All are pre-saved, so alerts display immediately on page load.

### Email Sending Logic

The system uses Nodemailer (in backend) or a mock system (in frontend):

```javascript
async function sendSMTPReminders(notifsToSend) {
  const userEmail = localStorage.getItem('userEmail');
  if (!userEmail) return;

  const response = await fetch('http://localhost:3000/api/send-reminders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userEmail: userEmail,
      notifications: notifsToSend
    })
  });
  // Email sent to SMTP service
}
```

---

### 2. Mark Notification as Read

**PUT** `/notifications/:notificationId/read`

**Authorization:** Required

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Notification marked as read"
}
```

---

### 3. Update Notification Preferences

**PUT** `/notifications/preferences`

**Authorization:** Required

**Request Body:**
```json
{
  "emailNotifications": true,
  "pushNotifications": true,
  "deadlineReminders": true,
  "emailFrequency": "daily",
  "reminderDaysBefore": 7
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Preferences updated"
}
```

---

## Error Handling

### Error Response Format

```json
{
  "status": "error",
  "message": "Human-readable error message",
  "code": "ERROR_CODE",
  "statusCode": 400,
  "timestamp": "2026-03-12T10:15:00Z",
  "data": {
    "field": "error details"
  }
}
```

### HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Successful request |
| 201 | Created | Resource created |
| 204 | No Content | Successful with no content |
| 400 | Bad Request | Invalid parameters |
| 401 | Unauthorized | Invalid/missing token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Email already exists |
| 422 | Unprocessable Entity | Validation error |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Server Error | Internal server error |

### Common Error Codes

```
AUTH_ERRORS:
- INVALID_CREDENTIALS: Wrong email/password
- EMAIL_NOT_VERIFIED: Email verification pending
- TOKEN_EXPIRED: JWT token expired
- INVALID_TOKEN: Invalid or malformed token

USER_ERRORS:
- EMAIL_EXISTS: Email already registered
- USER_NOT_FOUND: User doesn't exist
- PROFILE_INCOMPLETE: User hasn't completed profile

OPPORTUNITY_ERRORS:
- OPPORTUNITY_NOT_FOUND: Opportunity doesn't exist
- ALREADY_SAVED: Opportunity already saved
- APPLICATION_EXISTS: Already applied

VALIDATION_ERRORS:
- INVALID_DATE_FORMAT: Date format is wrong
- INVALID_EMAIL: Email format is invalid
```

---

## Rate Limiting

All endpoints are rate-limited to prevent abuse.

**Headers:**
```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1710412800
```

**Limits by Endpoint:**
```
Public endpoints: 10 requests per minute
Authenticated endpoints: 60 requests per minute
Upload endpoints: 5 requests per minute
extraction endpoints: 20 requests per hour
```

**Rate Limit Error:**
```json
{
  "status": "error",
  "message": "Too many requests. Please try again after 60 seconds.",
  "code": "RATE_LIMIT_EXCEEDED",
  "statusCode": 429,
  "data": {
    "retryAfter": 60
  }
}
```

---

## Webhooks

### Setup Webhook

**POST** `/webhooks`

**Authorization:** Required

**Request Body:**
```json
{
  "url": "https://yourapp.com/webhook",
  "events": ["application_submitted", "opportunity_created"],
  "active": true
}
```

### Webhook Events

```
- opportunity_created: New opportunity posted
- opportunity_expiring: Opportunity deadline in 3 days
- application_submitted: User submitted application
- application_status_changed: Application status updated
- notification_sent: Notification sent to user
```

### Webhook Payload

```json
{
  "event": "application_submitted",
  "timestamp": "2026-03-12T10:15:00Z",
  "data": {
    "applicationId": "507f1f77bcf86cd799439030",
    "userId": "507f1f77bcf86cd799439011",
    "opportunityId": "507f1f77bcf86cd799439012",
    "status": "submitted"
  },
  "signature": "sha256=..."
}
```

---

## Usage Examples

### JavaScript/Fetch

```javascript
// Login
const response = await fetch('https://api.opportunitytracker.com/api/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'Password123!'
  })
});

const data = await response.json();
const token = data.data.accessToken;

// Get opportunities
const oppResponse = await fetch(
  'https://api.opportunitytracker.com/api/v1/opportunities?category=Internship&limit=20',
  {
    headers: { 'Authorization': `Bearer ${token}` }
  }
);

const opportunities = await oppResponse.json();
```

### Python/Requests

```python
import requests

# Login
response = requests.post(
    'https://api.opportunitytracker.com/api/v1/auth/login',
    json={
        'email': 'john@example.com',
        'password': 'Password123!'
    }
)

token = response.json()['data']['accessToken']

# Get opportunities
headers = {'Authorization': f'Bearer {token}'}
response = requests.get(
    'https://api.opportunitytracker.com/api/v1/opportunities',
    params={'category': 'Internship', 'limit': 20},
    headers=headers
)

opportunities = response.json()
```

---

## Support

**Documentation:** https://docs.opportunitytracker.com
**API Status:** https://status.opportunitytracker.com
**Email Support:** api-support@opportunitytracker.com
**Slack Community:** Join our developer Slack channel
