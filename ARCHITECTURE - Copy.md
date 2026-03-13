# Opportunity Tracker for Students - System Architecture

## 1. System Overview

### Problem Statement
Students receive internship and opportunity notifications from multiple sources (WhatsApp, Email, Telegram, College Groups), making it difficult to track deadlines, eligibility, and apply links. These opportunities get buried in endless message threads.

### Solution
A unified platform where students can:
- Aggregate opportunities from multiple sources
- Use AI to extract structured data from unstructured text
- Track deadlines and set reminders
- Search, filter, and organize opportunities
- Apply directly or bookmark for later

---

## 2. System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         PRESENTATION LAYER                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  Landing     │  │ Auth Page    │  │  Dashboard   │           │
│  │  Page        │  │ (Login/Reg)  │  │  (React)     │           │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘           │
│         │                  │                  │                   │
│         └──────────────────┼──────────────────┘                   │
│                            │                                      │
├─────────────────────────────┼───────────────────────────────────┤
│                    API GATEWAY LAYER                             │
│                            │                                      │
│   ┌────────────────────────┴────────────────────────┐            │
│   │  REST API (Express.js)                          │            │
│   │  Base URL: /api/v1/                             │            │
│   └────────────────────────┬────────────────────────┘            │
│                            │                                      │
├─────────────────────────────┼───────────────────────────────────┤
│                    APPLICATION LAYER                             │
│                            │                                      │
│   ┌────────────────────────┴──────────────────┐                  │
│   │   Express.js Server                       │                  │
│   │                                           │                  │
│   │  ┌──────────────┐  ┌──────────────┐     │                  │
│   │  │ Auth Service │  │ Opportunity  │     │                  │
│   │  └──────────────┘  │ Service      │     │                  │
│   │                    └──────────────┘     │                  │
│   │  ┌──────────────┐  ┌──────────────┐     │                  │
│   │  │ AI/NLP       │  │ Notification │     │                  │
│   │  │ Extraction   │  │ Service      │     │                  │
│   │  └──────────────┘  └──────────────┘     │                  │
│   │                                           │                  │
│   └────────────────────────┬──────────────────┘                  │
│                            │                                      │
├─────────────────────────────┼───────────────────────────────────┤
│                      DATA ACCESS LAYER                           │
│                            │                                      │
│   ┌────────────────────────┴─────────────────┐                   │
│   │  MongoDB Driver                          │                   │
│   └────────────────────────┬─────────────────┘                   │
│                            │                                      │
├─────────────────────────────┼───────────────────────────────────┤
│                      DATABASE LAYER                              │
│                            │                                      │
│   ┌────────────────────────┴─────────────────┐                   │
│   │  MongoDB Atlas                           │                   │
│   │  - Users Collection                      │                   │
│   │  - Opportunities Collection              │                   │
│   │  - Saved Items Collection                │                   │
│   │  - Applications Collection               │                   │
│   └──────────────────────────────────────────┘                   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │ Google NLP   │  │ SendGrid     │  │ Firebase     │           │
│  │ (Text        │  │ (Email       │  │ (Real-time   │           │
│  │  Analysis)   │  │  Service)    │  │  Sync)       │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │ Stripe       │  │ AWS S3       │  │ Segment      │           │
│  │ (Payments)   │  │ (File        │  │ (Analytics)  │           │
│  │              │  │  Storage)    │  │              │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Data Flow Diagram

### User Registration & Login Flow
```
User Input → Auth Controller → User Service → MongoDB
    ↓              ↓                ↓            ↓
[Form Data]  [Validation]    [Hash Password] [Store User]
    ↓              ↓                ↓            ↓
              JWT Token Generated ← Confirm registration
```

### Opportunity Addition & AI Extraction Flow
```
User Input (Unstructured Text)
    ↓
Add Opportunity Controller
    ↓
[1] Store Raw Data
    ↓
[2] Send to AI/NLP Service
    ↓
    {External Service: Google NLP / Custom ML Model}
    ↓
Extract: Company, Role, Deadline, Eligibility, Link
    ↓
Validate Extracted Data
    ↓
Update Opportunity Record in MongoDB
    ↓
Return Structured Opportunity Card to Frontend
    ↓
Update Dashboard in Real-time
```

### Opportunity Search & Filter Flow
```
User Filters
    ↓
Search Controller
    ↓
Build MongoDB Query
    ↓
Query:
  - Text Search (Company, Role)
  - Category Filter
  - Deadline Filter (Using Aggregation)
  - Eligibility Filter
    ↓
Database Query
    ↓
Transform Results (Apply Permissions)
    ↓
Send to Frontend
    ↓
Display Opportunities Grid
```

### Deadline Notification Flow
```
Background Job (Runs every 24 hours)
    ↓
Query Opportunities where deadline is within 7 days
    ↓
For each opportunity:
  - Check if user is saved/following
  - Get user email
  - Check notification preference
    ↓
Send Email Notification via SendGrid
    ↓
Log notification event to Database
    ↓
Update notification timestamp
```

---

## 4. Tech Stack

### Frontend
- **Framework**: React.js / Vue.js
- **Styling**: TailwindCSS / Material-UI
- **State Management**: Redux / Zustand
- **APIs**: Axios / Fetch API
- **Calendar**: React Big Calendar
- **Notifications**: React Toast
- **Deployment**: Vercel / Netlify

### Backend
- **Runtime**: Node.js (v16+)
- **Framework**: Express.js
- **Language**: JavaScript/TypeScript
- **Authentication**: JWT + bcryptjs
- **Validation**: Joi / Yup
- **CORS**: cors middleware

### Database
- **Primary**: MongoDB Atlas
- **Caching**: Redis (for rate limiting, sessions)
- **Search**: MongoDB Text Index + Elasticsearch (optional)

### AI/NLP
- **Text Extraction**: Google Cloud NLP / Azure Text Analytics
- **Custom Models**: SpaCy / NLTK (for entity extraction)
- **Regex Patterns**: For deadline extraction

### External Services
- **Email**: SendGrid
- **File Storage**: AWS S3 / Google Cloud Storage
- **Analytics**: Segment / Mixpanel
- **Monitoring**: Sentry / New Relic
- **Payments**: Stripe (for premium features)

### DevOps
- **Hosting**: AWS EC2 / Heroku / DigitalOcean
- **Container**: Docker
- **Orchestration**: Kubernetes (optional)
- **CI/CD**: GitHub Actions / Jenkins
- **Version Control**: Git + GitHub

---

## 5. Database Schema

### Collections

#### Users Collection
```mongodb
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (hashed),
  college: String,
  branch: String,
  yearOfStudy: Number,
  profileCompleted: Boolean,
  preferences: {
    categories: [String],
    roles: [String],
    notifications: Boolean,
    emailFrequency: "daily" | "weekly" | "never"
  },
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date,
  isActive: Boolean
}
```

#### Opportunities Collection
```mongodb
{
  _id: ObjectId,
  company: String,
  role: String,
  category: "Internship" | "Job" | "Hackathon" | "Event",
  description: String,
  deadline: Date (indexed),
  eligibility: {
    branches: [String],
    minYear: Number,
    maxYear: Number,
    gpa: Number,
    skills: [String]
  },
  applyLink: String (URL),
  stipend: {
    amount: Number,
    currency: String,
    duration: String
  },
  location: String,
  jobType: "Remote" | "On-site" | "Hybrid",
  extractedSource: String,
  rawText: String,
  extractionConfidence: Number (0-1),
  postedBy: ObjectId (User reference),
  createdAt: Date,
  updatedAt: Date,
  views: Number,
  applications: Number,
  saved: Number
}
```

#### Saved Opportunities Collection
```mongodb
{
  _id: ObjectId,
  userId: ObjectId (indexed),
  opportunityId: ObjectId (indexed),
  savedAt: Date,
  notes: String,
  status: "Saved" | "Applied" | "Rejected" | "Interview"
}
```

#### Applications Collection
```mongodb
{
  _id: ObjectId,
  userId: ObjectId (indexed),
  opportunityId: ObjectId (indexed),
  appliedAt: Date,
  status: "Applied" | "Interview" | "Offer" | "Rejected" | "Accepted",
  resume: String (S3 URL),
  coverLetter: String,
  notes: String,
  lastUpdated: Date
}
```

#### Notifications Collection
```mongodb
{
  _id: ObjectId,
  userId: ObjectId (indexed),
  opportunityId: ObjectId,
  type: "deadline_reminder" | "new_opportunity" | "saved_expired",
  message: String,
  isRead: Boolean,
  createdAt: Date,
  sentAt: Date
}
```

---

## 6. API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user
- `POST /api/v1/auth/refresh-token` - Refresh JWT token
- `POST /api/v1/auth/forgot-password` - Password reset request
- `POST /api/v1/auth/reset-password` - Reset password

### User Profile
- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update user profile
- `DELETE /api/v1/users/me` - Delete account
- `PUT /api/v1/users/preferences` - Update user preferences
- `GET /api/v1/users/:userId` - Get public profile

### Opportunities
- `GET /api/v1/opportunities` - List all opportunities (with filters)
  - Query params: `category`, `role`, `deadline`, `branch`, `year`
  - Pagination: `page`, `limit`
- `GET /api/v1/opportunities/:id` - Get single opportunity
- `POST /api/v1/opportunities` - Create new opportunity
- `PUT /api/v1/opportunities/:id` - Update opportunity
- `DELETE /api/v1/opportunities/:id` - Delete opportunity
- `POST /api/v1/opportunities/search` - Advanced search with full-text
- `GET /api/v1/opportunities/:id/similar` - Get similar opportunities

### AI/Text Extraction
- `POST /api/v1/extract/opportunity` - Extract from unstructured text
  - Body: `{ text: String }`
  - Returns: Extracted opportunity data
- `POST /api/v1/extract/batch` - Batch extract from multiple texts
- `GET /api/v1/extract/confidence/:id` - Get extraction confidence score

### Saved Opportunities
- `GET /api/v1/saved` - List user's saved opportunities
- `POST /api/v1/saved/:opportunityId` - Save opportunity
- `DELETE /api/v1/saved/:opportunityId` - Unsave opportunity
- `GET /api/v1/saved/folders` - Get user's collections/folders
- `POST /api/v1/saved/folders` - Create new folder

### Applications
- `GET /api/v1/applications` - List user's applications
- `POST /api/v1/opportunities/:opportunityId/apply` - Apply to opportunity
- `PUT /api/v1/applications/:applicationId` - Update application status
- `GET /api/v1/applications/:applicationId/timeline` - Get application timeline
- `POST /api/v1/applications/:applicationId/withdraw` - Withdraw application

### Notifications
- `GET /api/v1/notifications` - Get user notifications
- `PUT /api/v1/notifications/:notificationId/read` - Mark as read
- `PUT /api/v1/notifications/all/read` - Mark all as read
- `DELETE /api/v1/notifications/:notificationId` - Delete notification
- `PUT /api/v1/notifications/preferences` - Update notification settings

### Analytics
- `GET /api/v1/analytics/dashboard` - Get dashboard statistics
- `GET /api/v1/analytics/opportunities` - Opportunities analytics
- `GET /api/v1/analytics/deadlines` - Deadlines statistics
- `POST /api/v1/analytics/track-event` - Track custom event

---

## 7. Component Architecture (Frontend)

### Pages
```
/
├── Landing Page (index.html)
│   ├── Hero Section
│   ├── Features Section
│   ├── How It Works
│   └── Footer
├── Auth Page (/auth)
│   ├── Login Tab
│   └── Register Tab
├── Dashboard (/dashboard)
│   ├── Header
│   ├── Sidebar Navigation
│   ├── Stats Section
│   ├── Search & Filter Bar
│   ├── Opportunities Grid
│   ├── Add Opportunity Modal
│   └── Footer
├── Profile Page (/profile)
│   ├── User Information
│   ├── Preferences
│   ├── Saved Opportunities
│   └── Applications History
├── Deadlines Page (/deadlines)
│   ├── Calendar View
│   ├── Deadline List
│   └── Notification Settings
└── Settings Page (/settings)
    ├── Account Settings
    ├── Privacy Settings
    └── API Keys (for integration)
```

### Reusable Components
```
Components/
├── OpportunityCard
│   └── Shows opportunity details, buttons
├── SearchBar
│   └── Search with filters
├── FilterPanel
│   └── Category, Role, Deadline filters
├── Pagination
│   └── Navigate through opportunities
├── Modal
│   └── Add/Edit opportunity dialog
├── NotificationToast
│   └── Success/Error messages
├── LoadingSpinner
│   └── Loading state
└── EmptyState
    └── No opportunities found
```

---

## 8. Security Considerations

### Authentication & Authorization
- JWT tokens with 1-hour expiry
- Refresh tokens stored in HTTP-only cookies
- Role-based access control (RBAC)
- OAuth2 integration (Google, LinkedIn)

### Data Protection
- HTTPS/TLS for all communications
- Password hashing with bcrypt (salt rounds: 12)
- Environment variables for secrets (use .env)
- MongoDB field-level encryption for sensitive data

### Input Validation
- Joi/Yup schema validation on backend
- XSS protection (sanitize inputs)
- SQL injection prevention (using ODM)
- Rate limiting on API endpoints (20 req/min)

### Compliance
- GDPR compliance (data export, deletion)
- Privacy policy and terms of service
- Regular security audits
- Penetration testing quarterly

---

## 9. Scalability & Performance

### Caching Strategy
- Redis cache for frequently accessed data
- Cache TTL: 1 hour for opportunities, 30 mins for user data
- Cache invalidation on data updates

### Database Optimization
- Indexed fields: email, deadline, category, userId
- Connection pooling
- Query optimization with aggregation pipeline
- Archive old opportunities (>6 months old)

### Frontend Optimization
- Lazy loading of components
- Image optimization (WebP format)
- Code splitting by route
- Service workers for offline support

### API Optimization
- Response pagination (default 20 items/page)
- Field selection (return only needed fields)
- Compression (gzip, brotli)
- CDN for static assets

---

## 10. Deployment Architecture

### Development
```
Local Development
↓
Git Push to GitHub
↓
GitHub Actions (CI Pipeline)
  - Run tests
  - Lint code
  - Build frontend
↓
Deploy to Staging (Heroku/AWS)
↓
Manual QA Testing
↓
Merge to Main Branch
```

### Production
```
Main Branch Push
↓
Automated Tests & Build
↓
Docker Image Build
↓
Push to Docker Registry
↓
Deploy to Kubernetes Cluster (or EC2)
↓
Health Checks
↓
Monitor Logs (CloudWatch/Sentry)
↓
Alert on Errors
```

### Environment Variables
```
.env
├── NODE_ENV=production/development
├── Database
│   ├── MONGODB_URI
│   ├── REDIS_URL
├── JWT
│   ├── JWT_SECRET
│   ├── JWT_EXPIRY
├── External Services
│   ├── SENDGRID_API_KEY
│   ├── AWS_ACCESS_KEY
│   ├── GOOGLE_NLP_KEY
├── Frontend
│   ├── REACT_APP_API_URL
│   └── REACT_APP_CDN_URL
```

---

## 11. Development Roadmap

### Phase 1 (MVP - Week 1-4)
- ✅ Landing page
- ✅ Authentication (Email/Password)
- ✅ Basic opportunity CRUD
- ✅ Search & Filter
- ✅ Save opportunities feature
- Backend API setup

### Phase 2 (Enhanced - Week 5-8)
- AI text extraction (basic patterns)
- Deadline notifications
- User profile & preferences
- Email confirmation
- Email digests

### Phase 3 (Advanced - Week 9-12)
- Advanced NLP/ML models
- Calendar integration
- Social sharing
- Referral program
- Premium features

### Phase 4 (Scale - Week 13+)
- Mobile app (React Native)
- Browser extension
- API for institutional access
- Analytics dashboard
- Community features

---

## 12. Testing Strategy

### Unit Tests
- Service methods (user, opportunity, auth)
- Utility functions
- Coverage: >80%
- Framework: Jest

### Integration Tests
- API endpoint tests
- Database operations
- Auth flows
- Coverage: >70%

### E2E Tests
- User registration flow
- Opportunity creation & search
- Application submission
- Framework: Cypress/Playwright

### Performance Tests
- Load testing (1000+ concurrent users)
- API response time (<200ms)
- Database query optimization
- Tool: Apache JMeter / K6

---

## 13. Monitoring & Logging

### Application Monitoring
- APM: New Relic / Datadog
- Error tracking: Sentry
- Performance metrics: Custom dashboard

### Log Aggregation
- ELK Stack (Elasticsearch, Logstash, Kibana)
- Log levels: ERROR, WARN, INFO, DEBUG
- Log retention: 30 days

### Alerts
- API response time > 500ms
- Error rate > 5%
- Database connection failures
- Memory usage > 80%

---

## 14. Future Enhancements

1. **AI Recommendations Engine**
   - Personalized opportunity suggestions
   - ML model based on user profile

2. **Integration Ecosystem**
   - WhatsApp bot integration
   - Telegram bot integration
   - Gmail plugin
   - LinkedIn integration

3. **Peer Networking**
   - User profiles with portfolio
   - Mentorship matching
   - Referral network

4. **Advanced Analytics**
   - Opportunity statistics by college
   - Placement trends
   - Company hiring patterns

5. **Mobile Application**
   - iOS and Android apps
   - Push notifications
   - Offline access

---

## Summary

The Opportunity Tracker is built with:
- **Scalable architecture** supporting 10,000+ concurrent users
- **AI-powered** text extraction for automation
- **Real-time** notifications and updates
- **Mobile-responsive** design
- **Security-first** approach with encryption and authentication
- **Cloud-based** infrastructure for reliability

This system serves as a comprehensive solution for students to manage their career opportunities effectively.
