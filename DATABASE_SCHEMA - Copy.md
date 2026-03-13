# Database Schema Documentation - Opportunity Tracker

## Overview
The database uses **MongoDB** as the primary datastore. All documents follow a consistent naming convention and include timestamps for audit trails.

---

## 1. Users Collection

### Schema Definition
```javascript
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "password", "name", "createdAt"],
      properties: {
        _id: {
          bsonType: "objectId",
          description: "Primary key"
        },
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
          description: "Unique email address"
        },
        password: {
          bsonType: "string",
          description: "Bcrypt hashed password (min 60 chars)"
        },
        name: {
          bsonType: "string",
          minLength: 2,
          maxLength: 100,
          description: "Full name of the user"
        },
        college: {
          bsonType: "string",
          description: "Name of the college/university"
        },
        branch: {
          bsonType: "string",
          enum: ["CSE", "ECE", "ME", "CE", "EE", "BIOTECH", "OTHER"],
          description: "Branch/Department of study"
        },
        yearOfStudy: {
          bsonType: "int",
          minimum: 1,
          maximum: 6,
          description: "Year of study (1-6)"
        },
        profileCompleted: {
          bsonType: "bool",
          description: "Whether profile setup is complete"
        },
        phone: {
          bsonType: "string",
          pattern: "^[0-9]{10}$",
          description: "Optional phone number"
        },
        avatar: {
          bsonType: "string",
          description: "Avatar URL (S3/CDN)"
        },
        bio: {
          bsonType: "string",
          maxLength: 500,
          description: "User bio/about section"
        },
        preferences: {
          bsonType: "object",
          properties: {
            categories: {
              bsonType: "array",
              items: {
                bsonType: "string",
                enum: ["Internship", "Job", "Hackathon", "Event"]
              },
              description: "Preferred opportunity types"
            },
            roles: {
              bsonType: "array",
              items: { bsonType: "string" },
              description: "Interested roles (SWE, DS, PM, etc)"
            },
            locations: {
              bsonType: "array",
              items: { bsonType: "string" },
              description: "Preferred locations"
            },
            notifications: {
              bsonType: "bool",
              default: true,
              description: "Enable notifications"
            },
            emailFrequency: {
              bsonType: "string",
              enum: ["daily", "weekly", "never"],
              default: "weekly"
            },
            unsubscribeToken: {
              bsonType: "string",
              description: "Token for unsubscribe links"
            }
          }
        },
        socialLinks: {
          bsonType: "object",
          properties: {
            linkedin: { bsonType: "string" },
            github: { bsonType: "string" },
            portfolio: { bsonType: "string" },
            twitter: { bsonType: "string" }
          }
        },
        educationDetails: {
          bsonType: "object",
          properties: {
            gpa: {
              bsonType: "double",
              minimum: 0,
              maximum: 10
            },
            skills: {
              bsonType: "array",
              items: { bsonType: "string" }
            },
            languages: {
              bsonType: "array",
              items: { bsonType: "string" }
            }
          }
        },
        subscription: {
          bsonType: "object",
          properties: {
            plan: {
              bsonType: "string",
              enum: ["free", "pro", "premium"],
              default: "free"
            },
            startDate: { bsonType: "date" },
            endDate: { bsonType: "date" },
            autoRenew: { bsonType: "bool" },
            paymentStatus: {
              bsonType: "string",
              enum: ["active", "cancelled", "expired"]
            }
          }
        },
        accountStatus: {
          bsonType: "string",
          enum: ["active", "inactive", "suspended", "deleted"],
          default: "active"
        },
        lastLogin: {
          bsonType: "date",
          description: "Last login timestamp"
        },
        loginAttempts: {
          bsonType: "int",
          default: 0,
          description: "Failed login attempts (reset after 24h)"
        },
        emailVerified: {
          bsonType: "bool",
          default: false
        },
        emailVerificationToken: {
          bsonType: "string",
          description: "Token for email verification"
        },
        emailVerificationExpiry: {
          bsonType: "date"
        },
        twoFactorEnabled: {
          bsonType: "bool",
          default: false
        },
        twoFactorSecret: {
          bsonType: "string",
          description: "Encrypted 2FA secret"
        },
        createdAt: {
          bsonType: "date",
          description: "Account creation timestamp"
        },
        updatedAt: {
          bsonType: "date",
          description: "Last update timestamp"
        },
        deletedAt: {
          bsonType: "date",
          description: "Soft delete timestamp"
        }
      }
    }
  }
});

// Indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });
db.users.createIndex({ "preferences.categories": 1 });
db.users.createIndex({ emailVerified: 1, accountStatus: 1 });
```

### Sample Document
```json
{
  "_id": ObjectId("123..."),
  "email": "john@example.com",
  "password": "$2b$12$...",
  "name": "John Doe",
  "college": "IIT Delhi",
  "branch": "CSE",
  "yearOfStudy": 3,
  "profileCompleted": true,
  "phone": "9876543210",
  "avatar": "https://cdn.example.com/avatars/123.jpg",
  "preferences": {
    "categories": ["Internship", "Job"],
    "roles": ["SWE", "DS"],
    "notifications": true,
    "emailFrequency": "weekly"
  },
  "educationDetails": {
    "gpa": 8.5,
    "skills": ["Python", "React", "MongoDB"],
    "languages": ["English", "Hindi"]
  },
  "subscription": {
    "plan": "free",
    "startDate": ISODate("2026-01-01"),
    "paymentStatus": "active"
  },
  "createdAt": ISODate("2026-03-01T10:00:00Z"),
  "updatedAt": ISODate("2026-03-12T15:30:00Z"),
  "lastLogin": ISODate("2026-03-12T14:20:00Z")
}
```

---

## 2. Opportunities Collection

### Schema Definition
```javascript
db.createCollection("opportunities", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["company", "role", "category", "deadline"],
      properties: {
        _id: { bsonType: "objectId" },
        company: {
          bsonType: "string",
          minLength: 2,
          maxLength: 100
        },
        role: {
          bsonType: "string",
          minLength: 2,
          maxLength: 100
        },
        category: {
          bsonType: "string",
          enum: ["Internship", "Job", "Hackathon", "Event"]
        },
        description: {
          bsonType: "string",
          maxLength: 5000
        },
        responsibilities: {
          bsonType: "array",
          items: { bsonType: "string" },
          maxItems: 10
        },
        deadline: {
          bsonType: "date",
          description: "Application deadline"
        },
        eligibility: {
          bsonType: "object",
          properties: {
            branches: {
              bsonType: "array",
              items: { bsonType: "string" }
            },
            minYear: { bsonType: "int" },
            maxYear: { bsonType: "int" },
            minGPA: { bsonType: "double" },
            skills: {
              bsonType: "array",
              items: { bsonType: "string" }
            },
            backlogsAllowed: { bsonType: "bool" }
          }
        },
        applyLink: {
          bsonType: "string",
          pattern: "^https?://"
        },
        stipend: {
          bsonType: "object",
          properties: {
            amount: { bsonType: "int" },
            currency: { bsonType: "string" },
            duration: { bsonType: "string" },
            additional: { bsonType: "string" }
          }
        },
        location: {
          bsonType: "string"
        },
        jobType: {
          bsonType: "string",
          enum: ["Remote", "On-site", "Hybrid"]
        },
        duration: {
          bsonType: "string",
          description: "e.g., 3 months, 6 months"
        },
        postedBy: {
          bsonType: "objectId",
          description: "Reference to Users collection"
        },
        source: {
          bsonType: "string",
          enum: ["manual", "extracted", "api", "email"],
          description: "How opportunity was added"
        },
        rawText: {
          bsonType: "string",
          description: "Original unstructured text"
        },
        extractionMetadata: {
          bsonType: "object",
          properties: {
            extractionMethod: { bsonType: "string" },
            confidenceScore: { bsonType: "double" },
            extractedFields: {
              bsonType: "object",
              properties: {
                company: { bsonType: "string" },
                role: { bsonType: "string" },
                deadline: { bsonType: "string" }
              }
            },
            extractedAt: { bsonType: "date" }
          }
        },
        stats: {
          bsonType: "object",
          properties: {
            views: { bsonType: "int", default: 0 },
            applications: { bsonType: "int", default: 0 },
            saves: { bsonType: "int", default: 0 },
            shares: { bsonType: "int", default: 0 }
          }
        },
        tags: {
          bsonType: "array",
          items: { bsonType: "string" },
          maxItems: 10
        },
        status: {
          bsonType: "string",
          enum: ["active", "expired", "closed", "draft"],
          default: "active"
        },
        visibility: {
          bsonType: "string",
          enum: ["public", "private", "collegeOnly"],
          default: "public"
        },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" },
        expiresAt: { bsonType: "date" }
      }
    }
  }
});

// Indexes
db.opportunities.createIndex({ deadline: 1 });
db.opportunities.createIndex({ category: 1, deadline: 1 });
db.opportunities.createIndex({ company: "text", role: "text" });
db.opportunities.createIndex({ createdAt: -1 });
db.opportunities.createIndex({ status: 1, deadline: 1 });
db.opportunities.createIndex({ "eligibility.branches": 1 });
db.opportunities.createIndex({ postedBy: 1, createdAt: -1 });
```

### Sample Document
```json
{
  "_id": ObjectId("456..."),
  "company": "Google",
  "role": "Software Engineer Intern",
  "category": "Internship",
  "description": "Join Google's engineering team...",
  "deadline": ISODate("2026-04-15T23:59:59Z"),
  "eligibility": {
    "branches": ["CSE", "ECE"],
    "minYear": 2,
    "maxYear": 4,
    "minGPA": 7.0,
    "skills": ["Python", "C++", "DSA"]
  },
  "applyLink": "https://google.com/careers/internship",
  "stipend": {
    "amount": 150000,
    "currency": "INR",
    "duration": "3 months"
  },
  "location": "Bangalore",
  "jobType": "On-site",
  "postedBy": ObjectId("123..."),
  "source": "manual",
  "stats": {
    "views": 1250,
    "applications": 340,
    "saves": 450
  },
  "tags": ["SWE", "Backend", "India"],
  "status": "active",
  "createdAt": ISODate("2026-03-01T10:00:00Z"),
  "updatedAt": ISODate("2026-03-12T15:30:00Z")
}
```

---

## 3. Saved Opportunities Collection

### Schema Definition
```javascript
db.createCollection("saved_opportunities", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "opportunityId"],
      properties: {
        _id: { bsonType: "objectId" },
        userId: {
          bsonType: "objectId",
          description: "Reference to Users collection"
        },
        opportunityId: {
          bsonType: "objectId",
          description: "Reference to Opportunities collection"
        },
        folder: {
          bsonType: "string",
          description: "Folder/Collection name",
          default: "default"
        },
        notes: {
          bsonType: "string",
          maxLength: 2000,
          description: "Personal notes about this opportunity"
        },
        status: {
          bsonType: "string",
          enum: ["saved", "applied", "rejected", "interviewing", "accepted"],
          default: "saved"
        },
        applicationData: {
          bsonType: "object",
          properties: {
            applicationId: { bsonType: "objectId" },
            appliedAt: { bsonType: "date" },
            currentStatus: { bsonType: "string" }
          }
        },
        reminder: {
          bsonType: "object",
          properties: {
            enabled: { bsonType: "bool" },
            daysBeforeDeadline: { bsonType: "int" },
            reminderSent: { bsonType: "bool" }
          }
        },
        savedAt: { bsonType: "date" },
        lastModified: { bsonType: "date" }
      }
    }
  }
});

// Indexes
db.saved_opportunities.createIndex({ userId: 1, savedAt: -1 });
db.saved_opportunities.createIndex({ userId: 1, status: 1 });
db.saved_opportunities.createIndex({ opportunityId: 1 });
db.saved_opportunities.createIndex({ userId: 1, opportunityId: 1 }, { unique: true });
db.saved_opportunities.createIndex({ folder: 1 });
```

---

## 4. Applications Collection

### Schema Definition
```javascript
db.createCollection("applications", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "opportunityId"],
      properties: {
        _id: { bsonType: "objectId" },
        userId: { bsonType: "objectId" },
        opportunityId: { bsonType: "objectId" },
        applicationStatus: {
          bsonType: "string",
          enum: ["draft", "submitted", "under_review", "shortlisted", "rejected", "interview", "offer", "accepted", "declined"],
          default: "draft"
        },
        appliedAt: { bsonType: "date" },
        resume: {
          bsonType: "object",
          properties: {
            fileName: { bsonType: "string" },
            s3Url: { bsonType: "string" },
            uploadedAt: { bsonType: "date" }
          }
        },
        coverLetter: {
          bsonType: "string",
          maxLength: 5000
        },
        customAnswers: {
          bsonType: "object",
          properties: {
            answers: {
              bsonType: "array",
              items: {
                bsonType: "object",
                properties: {
                  questionId: { bsonType: "string" },
                  question: { bsonType: "string" },
                  answer: { bsonType: "string" }
                }
              }
            }
          }
        },
        timeline: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              event: { bsonType: "string" },
              status: { bsonType: "string" },
              timestamp: { bsonType: "date" },
              notes: { bsonType: "string" }
            }
          }
        },
        interviewRounds: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              round: { bsonType: "int" },
              roundType: { bsonType: "string" },
              status: { bsonType: "string" },
              scheduledAt: { bsonType: "date" },
              completedAt: { bsonType: "date" },
              feedback: { bsonType: "string" }
            }
          }
        },
        offer: {
          bsonType: "object",
          properties: {
            status: { bsonType: "string" },
            offerDetails: { bsonType: "string" },
            receivedAt: { bsonType: "date" },
            deadlineToRespond: { bsonType: "date" },
            accepted: { bsonType: "bool" },
            acceptedAt: { bsonType: "date" }
          }
        },
        score: {
          bsonType: "double",
          minimum: 0,
          maximum: 100
        },
        notes: { bsonType: "string" },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  }
});

// Indexes
db.applications.createIndex({ userId: 1, appliedAt: -1 });
db.applications.createIndex({ userId: 1, applicationStatus: 1 });
db.applications.createIndex({ opportunityId: 1 });
db.applications.createIndex({ userId: 1, opportunityId: 1 }, { unique: true });
```

---

## 5. Notifications Collection

### Schema Definition
```javascript
db.createCollection("notifications", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "type"],
      properties: {
        _id: { bsonType: "objectId" },
        userId: { bsonType: "objectId" },
        type: {
          bsonType: "string",
          enum: [
            "deadline_reminder",
            "new_opportunity",
            "application_status",
            "saved_expiring",
            "interview_scheduled",
            "offer_received"
          ]
        },
        opportunityId: { bsonType: "objectId" },
        applicationId: { bsonType: "objectId" },
        title: { bsonType: "string" },
        message: { bsonType: "string" },
        actionUrl: { bsonType: "string" },
        isRead: { bsonType: "bool", default: false },
        readAt: { bsonType: "date" },
        sentVia: {
          bsonType: "array",
          items: {
            bsonType: "string",
            enum: ["in_app", "email", "push"]
          }
        },
        createdAt: { bsonType: "date" },
        expiresAt: { bsonType: "date" }
      }
    }
  }
});

// Indexes
db.notifications.createIndex({ userId: 1, createdAt: -1 });
db.notifications.createIndex({ userId: 1, isRead: 1 });
db.notifications.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
```

---

## 6. Session Collection

### Schema Definition
```javascript
db.createCollection("sessions", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "tokenHash"],
      properties: {
        _id: { bsonType: "objectId" },
        userId: { bsonType: "objectId" },
        tokenHash: { bsonType: "string" },
        refreshTokenHash: { bsonType: "string" },
        deviceInfo: {
          bsonType: "object",
          properties: {
            userAgent: { bsonType: "string" },
            ipAddress: { bsonType: "string" },
            browser: { bsonType: "string" },
            os: { bsonType: "string" }
          }
        },
        expiresAt: { bsonType: "date" },
        lastActivity: { bsonType: "date" },
        createdAt: { bsonType: "date" }
      }
    }
  }
});

// Indexes
db.sessions.createIndex({ userId: 1 });
db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
```

---

## 7. Analytics Collection

### Schema Definition
```javascript
db.createCollection("analytics", {
  properties: {
    _id: { bsonType: "objectId" },
    userId: { bsonType: "objectId" },
    eventType: { bsonType: "string" },
    opportunityId: { bsonType: "objectId" },
    eventData: { bsonType: "object" },
    timestamp: { bsonType: "date" }
  }
});

// Indexes
db.analytics.createIndex({ userId: 1, timestamp: -1 });
db.analytics.createIndex({ eventType: 1 });
db.analytics.createIndex({ timestamp: 1 }, { expireAfterSeconds: 7776000 }); // 90 days
```

---

## 8. Relationships (ERD)

```
Users (1) ──────────── (Many) Opportunities (posted by)
  │                           │
  │                           │
  │                    Saved_Opportunities
  │                    (belongs to)
  │
  └──── (1) ────── (Many) Applications
  
Users (1) ──────────── (Many) Notifications
Users (1) ──────────---- (Many) Sessions
Users (1) ──────────---- (Many) Analytics
```

---

## 9. Migration Scripts

### Create Collections
```javascript
// Run on first deployment
const createCollections = async () => {
  try {
    await db.createCollection("users");
    await db.createCollection("opportunities");
    await db.createCollection("saved_opportunities");
    await db.createCollection("applications");
    await db.createCollection("notifications");
    await db.createCollection("sessions");
    await db.createCollection("analytics");
    console.log("Collections created successfully");
  } catch (error) {
    console.error("Error creating collections:", error);
  }
};
```

### Add New Field
```javascript
// Add "isPremium" field to users (migration v2)
db.users.updateMany({}, { $set: { isPremium: false } });
```

### Drop Deprecated Field
```javascript
// Remove old "phone2" field
db.users.updateMany({}, { $unset: { phone2: "" } });
```

---

## 10. Performance Tuning

### Query Optimization
```javascript
// Good: Uses indexed fields
db.opportunities.find({
  deadline: { $gte: new Date(), $lte: new Date(Date.now() + 7*24*60*60*1000) },
  status: "active"
}).limit(20);

// Bad: Uses non-indexed field
db.opportunities.find({
  description: "internship",
  status: "active"
});
```

### Aggregation Examples
```javascript
// Find upcoming deadlines for user
db.saved_opportunities.aggregate([
  { $match: { userId: ObjectId("...") } },
  { $lookup: {
      from: "opportunities",
      localField: "opportunityId",
      foreignField: "_id",
      as: "opportunity"
    }
  },
  { $unwind: "$opportunity" },
  { $match: {
      "opportunity.deadline": {
        $gte: new Date(),
        $lte: new Date(Date.now() + 7*24*60*60*1000)
      }
    }
  },
  { $sort: { "opportunity.deadline": 1 } }
]);
```

---

## 11. Backup & Recovery

### Backup Strategy
```bash
# Daily backup at 2 AM
mongodump --uri="mongodb+srv://..." --out=/backup/opportunity_tracker_$(date +%Y%m%d)

# Weekly backup to S3
aws s3 sync /backup s3://bucket-name/mongodb-backups/
```

### Recovery
```bash
# Restore from backup
mongorestore --uri="mongodb+srv://..." /backup/opportunity_tracker_20260312
```

---

## Summary

- **8 main collections** with proper validation
- **25+ indexes** for optimal query performance
- **TTL indexes** for automatic cleanup
- **Relationships** using ObjectId references
- **Timestamps** on all documents for audit trails
- **Soft deletes** where applicable
- **Encryption** for sensitive fields (passwords, tokens)
