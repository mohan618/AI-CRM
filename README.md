<div align="center">

# ⚡ AI-CRM

### AI-Powered Customer Relationship Management System

Manage customer relationships, track sales opportunities, automate
follow-ups and make informed sales decisions with generative AI.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://ai-crm-nine-steel.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend_API-Live-16A34A?style=for-the-badge&logo=render&logoColor=white)](https://ai-crm-backend-mohan.onrender.com)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mohan618/AI-CRM)

<br>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-AI_Inference-F55036?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

<br>

![Project Status](https://img.shields.io/badge/Status-Deployed-success)
![Stack](https://img.shields.io/badge/Stack-MERN-blue)
![Architecture](https://img.shields.io/badge/Architecture-REST_API-purple)
![AI](https://img.shields.io/badge/AI-GPT--OSS--120B-orange)

**Built by [Mohan Kumar](https://github.com/mohan618)**

[Overview](#overview) •
[Features](#features) •
[Architecture](#system-architecture) •
[AI Integration](#artificial-intelligence-integration) •
[Installation](#installation-and-setup) •
[API Documentation](#api-documentation)

</div>

---

## 🌐 Live Deployment

| Service | Platform | Link |
|---|---|---|
| Frontend | Vercel | [Launch AI-CRM](https://ai-crm-nine-steel.vercel.app) |
| Backend | Render | [Backend Status](https://ai-crm-backend-mohan.onrender.com) |
| Database | MongoDB Atlas | Managed Cloud Database |
| AI Inference | Groq | GPT-OSS-120B |
| Source Code | GitHub | [View Repository](https://github.com/mohan618/AI-CRM) |

> [!NOTE]
> The backend is hosted on Render's free instance.
> The first request after a period of inactivity may take
> 50 seconds or more while the server starts.

> [!IMPORTANT]
> This application is a portfolio and demonstration project.
> Use fictional customer information when exploring its features.
> Avoid entering confidential business or personal information.

---

## Overview

AI-CRM is a full-stack Customer Relationship Management application
built using the MERN stack and integrated with generative AI
through the Groq API.

The application provides a centralized workspace for managing
customer relationships, tracking sales opportunities, organizing
follow-ups and monitoring sales performance.

Users can manage the complete lifecycle of a sales lead, from
initial inquiry through qualification, proposal and deal closure.

AI-assisted features help users summarize sales opportunities,
assess potential deal risks, generate professional email drafts
and identify areas of improvement within their sales pipeline.

The application also supports Indian currency formatting and
India-specific date handling for relevant business workflows.

### Key Highlights

- Full-stack MERN application
- JWT-based authentication
- User-specific data management
- Interactive Kanban sales pipeline
- AI-powered lead analysis
- AI-generated email drafts
- Sales performance analytics
- Centralized global search
- Follow-up reminders and notifications
- Responsive user interface
- RESTful API architecture
- Cloud-hosted frontend and backend

---

## Table of Contents

1. [Problem Statement](#problem-statement)
2. [Project Objectives](#project-objectives)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Database Architecture](#database-architecture)
7. [Authentication Workflow](#authentication-workflow)
8. [Artificial Intelligence Integration](#artificial-intelligence-integration)
9. [Sales Pipeline](#sales-pipeline)
10. [Dashboard Analytics](#dashboard-analytics)
11. [Project Structure](#project-structure)
12. [API Documentation](#api-documentation)
13. [Installation and Setup](#installation-and-setup)
14. [Environment Variables](#environment-variables)
15. [Deployment Architecture](#deployment-architecture)
16. [Security Implementation](#security-implementation)
17. [Performance Optimization](#performance-optimization)
18. [Testing and Verification](#testing-and-verification)
19. [Current Limitations](#current-limitations)
20. [Future Enhancements](#future-enhancements)
21. [Acknowledgements](#acknowledgements)
22. [Developer](#developer)

---

## Problem Statement

Small businesses, freelancers and sales professionals frequently
manage customer relationships using spreadsheets, messaging
applications and disconnected tools.

This can introduce several operational challenges:

- Difficulty tracking customer interactions
- Missed follow-up opportunities
- Limited visibility into sales performance
- Inconsistent lead prioritization
- Repetitive email drafting
- Difficulty identifying high-risk opportunities
- Scattered customer information
- Manual revenue calculations

AI-CRM addresses these challenges by combining customer management,
sales tracking, analytics and AI-assisted decision support within
a single application.

---

## Project Objectives

- Develop a centralized customer management platform.
- Support secure user authentication and protected API access.
- Provide an interactive sales pipeline.
- Simplify customer information management.
- Reduce repetitive sales-related activities.
- Generate contextual sales recommendations using AI.
- Provide useful insights into business performance.
- Enable users to organize and track follow-up activities.
- Build a maintainable full-stack application.
- Deploy the application using cloud infrastructure.

---

## Features

### 1. User Authentication

The authentication module manages user registration, login
and session restoration.

| Feature | Status |
|---|---|
| User Registration | Implemented |
| User Login | Implemented |
| JWT Authentication | Implemented |
| Password Hashing | Implemented |
| Protected Routes | Implemented |
| Session Restoration | Implemented |
| Logout | Implemented |
| Profile Management | Implemented |
| Password Change | Implemented |

### 2. Lead Management

The lead management module allows users to organize,
qualify and track potential customers.

- Create new leads
- View individual lead details
- Edit existing leads
- Delete leads
- Bulk delete selected leads
- Search customer information
- Filter leads by stage
- Filter leads by priority
- Filter leads by source
- Sort lead information
- Export lead data to CSV
- Switch between table and card views
- Analyze individual leads using AI

#### Lead Information

| Field | Description |
|---|---|
| Name | Customer name |
| Company | Associated organization |
| Email | Customer email address |
| Phone | Customer contact number |
| Status | Current sales stage |
| Priority | Sales opportunity priority |
| Source | Lead acquisition source |
| Value | Estimated deal value |
| Notes | Additional customer information |

### 3. Sales Pipeline

An interactive Kanban board provides a visual representation
of sales opportunities.

- Drag-and-drop lead cards
- Update sales stages
- Persist card ordering
- Display deal totals
- Track won opportunities
- Track lost opportunities
- Maintain deal closure dates
- Save pipeline changes to MongoDB

### 4. Contact Management

The contacts module provides a dedicated customer directory.

- Create, view, edit and delete contacts
- Search contact information
- Manage contact tags
- Mark favorite contacts
- Store company information
- Maintain job titles
- Store contact notes
- Access individual contact details

### 5. Notes Management

Users can maintain contextual information about customers
and sales opportunities.

- Create personal notes
- Edit and delete notes
- Pin important notes
- Search note content
- Link notes to leads
- Link notes to contacts
- Filter linked and unlinked notes
- Organize notes using a card-based layout

### 6. Follow-up Management

The task management module helps users organize sales-related
activities and customer follow-ups.

- Create follow-up tasks
- Assign due dates
- Set task priorities
- Update task status
- Track overdue activities
- Identify upcoming tasks
- Mark tasks as completed
- Link tasks to leads and contacts
- Monitor completion progress

#### Task Status

| Status | Description |
|---|---|
| Pending | Activity awaiting execution |
| In Progress | Activity currently being handled |
| Completed | Successfully completed activity |

### 7. Dashboard Analytics

The dashboard provides an overview of sales activity
and business performance.

- Revenue won
- Total lead count
- Pipeline value
- Total contacts
- Open tasks
- Conversion rate
- Sales pipeline visualization
- Revenue trends
- Lead source distribution
- Recent activity
- AI-powered sales insights

### 8. AI Lead Summary

The AI lead analysis module evaluates selected lead information
and generates contextual recommendations.

Generated information includes:

- Lead summary
- Deal risk score
- Suggested priority
- Recommended next action

### 9. AI Email Generator

Users can generate personalized business email drafts using
lead information and selected communication preferences.

- Context-aware email drafting
- Purpose selection
- Tone selection
- Subject generation
- Email body generation
- Copy-to-clipboard functionality

Email drafts can be reviewed before use.

### 10. AI Sales Insights

The sales insights module analyzes aggregated CRM information
and generates recommendations.

- Pipeline health assessment
- Sales performance observations
- Potential risk identification
- Recommended actions
- Follow-up improvement suggestions

### 11. Global Search

A centralized search interface enables users to find
information across multiple CRM modules.

| Search Category | Supported |
|---|---|
| Leads | Yes |
| Contacts | Yes |
| Notes | Yes |
| Follow-ups | Yes |

#### Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + K` | Open global search |
| `Cmd + K` | Open global search on macOS |
| `Esc` | Close search dialog |

Search results provide access to relevant CRM records.

### 12. Notifications

The notification panel provides follow-up reminders.

- Overdue task reminders
- Upcoming task reminders
- Unread notification indicators
- Mark individual notifications as read
- Mark all notifications as read
- Refresh notifications
- Navigate to follow-up management

### 13. Account Settings

- Update full name
- Update company information
- Configure avatar URL
- Change account password
- View AI provider configuration
- View account information
- Logout

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| Vite | Development server and production builds |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layouts |
| React Router | Client-side routing |
| Axios | HTTP requests and interceptors |
| Lucide React | Application icons |
| Sonner | Toast notifications |
| React Context API | Authentication state management |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API development |
| MongoDB | Document database |
| Mongoose | Database modeling and validation |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |
| CORS | Cross-origin configuration |
| Helmet | HTTP security headers |
| Express Rate Limit | API request rate limiting |

### Artificial Intelligence

| Technology | Purpose |
|---|---|
| Groq API | LLM inference |
| GPT-OSS-120B | Language generation and analysis |
| Prompt Engineering | Task-specific AI instructions |
| JSON Validation | Structured response verification |

### Deployment and Development Tools

| Tool | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| MongoDB Atlas | Cloud database hosting |
| VS Code | Development environment |
| Thunder Client | API testing |
| Postman | API testing |
| npm | Dependency management |

---

## System Architecture

AI-CRM follows a layered client-server architecture that separates
the presentation layer, application logic, database operations
and external AI services.

This separation makes individual modules easier to maintain,
test and extend.

### 1. High-Level System Architecture

```mermaid
flowchart TB

    U["User / Sales Representative"]

    subgraph FRONTEND["Presentation Layer - React"]
        UI["CRM User Interface"]
        ROUTER["React Router"]
        AUTH["Authentication Context"]
        AXIOS["Axios API Client"]

        UI --> ROUTER
        UI --> AUTH
        ROUTER --> AXIOS
        AUTH --> AXIOS
    end

    subgraph BACKEND["Application Layer - Node.js and Express"]
        API["REST API"]
        SECURITY["Security Middleware"]
        ROUTES["API Routes"]
        JWT["JWT Authentication"]
        CTRL["Business Logic Controllers"]
        SERVICE["AI Service"]

        API --> SECURITY
        SECURITY --> ROUTES
        ROUTES -->|"Protected requests"| JWT
        JWT --> CTRL
        ROUTES -->|"Public requests"| CTRL
        CTRL <--> SERVICE
    end

    subgraph DATABASE["Data Layer"]
        ODM["Mongoose Models"]
        DB[("MongoDB Atlas")]

        ODM <--> DB
    end

    subgraph AI["External AI Services"]
        GROQ["Groq API"]
        MODEL["GPT-OSS-120B"]

        GROQ <--> MODEL
    end

    U <--> UI
    AXIOS <-->|"HTTPS and JSON"| API
    CTRL <-->|"Database operations"| ODM
    SERVICE <-->|"Selected CRM data"| GROQ

    classDef frontend fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef backend fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef database fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef ai fill:#f3e8ff,stroke:#9333ea,color:#581c87

    class UI,ROUTER,AUTH,AXIOS frontend
    class API,SECURITY,ROUTES,JWT,CTRL,SERVICE backend
    class ODM,DB database
    class GROQ,MODEL ai
```

### 2. Architecture Explanation

#### Presentation Layer

The frontend is developed using React and Tailwind CSS.

It handles:

- User interactions
- Form management
- Client-side routing
- Dashboard visualization
- Authentication state
- Loading and error states
- API response rendering

Reusable components provide consistent behavior and styling
across CRM modules.

#### API Communication Layer

Axios acts as the communication layer between the frontend
and backend.

The application uses a centralized API client to manage:

- Backend base URL
- Authorization headers
- Request timeouts
- Response processing
- API error handling

The service layer exposes reusable functions for individual
CRM modules.

#### Application Layer

The Express backend handles incoming requests and coordinates
business operations.

Responsibilities include:

- Request validation
- Authentication
- Resource ownership verification
- Business logic
- Database operations
- Sales analytics
- AI communication
- Error handling

#### Data Layer

MongoDB Atlas stores application data in document-based
collections.

Mongoose provides:

- Schema definitions
- Data validation
- Document relationships
- Database queries
- Index definitions
- Transaction support

#### AI Integration Layer

The AI service communicates with Groq through server-side
API requests.

The backend prepares relevant information, constructs prompts,
validates model responses and returns structured data to
the frontend.

AI provider credentials remain within the backend environment.

### 3. Request-Response Lifecycle

```mermaid
sequenceDiagram
    autonumber

    actor User
    participant UI as React Frontend
    participant API as Express API
    participant Auth as JWT Middleware
    participant DB as MongoDB Atlas

    User->>UI: Request CRM information
    UI->>API: HTTPS request with Bearer token
    API->>Auth: Verify authentication

    alt Valid token
        Auth->>DB: Retrieve authenticated user
        DB-->>Auth: User information
        Auth-->>API: Authenticated request
        API->>DB: Query user-owned records
        DB-->>API: Requested records
        API-->>UI: JSON response
        UI-->>User: Display updated information
    else Invalid or expired token
        Auth-->>API: Authentication failure
        API-->>UI: HTTP 401
        UI-->>User: Request authentication
    end
```

### 4. Backend Design

The backend is organized into routes, controllers, middleware,
models and services.

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Controllers | Execute business logic |
| Middleware | Handle authentication and request processing |
| Models | Define database structure |
| Services | Manage reusable application functionality |
| Server | Configure and initialize the application |

---

## Database Architecture

The application uses MongoDB Atlas as its primary database.

Five main collections support the CRM functionality.

| Collection | Purpose |
|---|---|
| Users | Account and authentication information |
| Leads | Sales opportunities |
| Contacts | Customer directory |
| Notes | Customer and sales-related information |
| Tasks | Follow-ups and scheduled activities |

### Entity Relationship Diagram

```mermaid
erDiagram

    USER ||--o{ LEAD : owns
    USER ||--o{ CONTACT : owns
    USER ||--o{ NOTE : creates
    USER ||--o{ TASK : manages

    LEAD o|--o{ NOTE : references
    CONTACT o|--o{ NOTE : references
    LEAD o|--o{ TASK : relates
    CONTACT o|--o{ TASK : relates

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string company
        string avatar
        string role
        Date createdAt
        Date updatedAt
    }

    LEAD {
        ObjectId _id PK
        ObjectId user FK
        string name
        string company
        string email
        string phone
        string status
        string priority
        string source
        number value
        number order
        string notes
        Date createdAt
        Date updatedAt
    }

    CONTACT {
        ObjectId _id PK
        ObjectId user FK
        string name
        string title
        string company
        string email
        string phone
        array tags
        boolean favorite
        string notes
        Date createdAt
        Date updatedAt
    }

    NOTE {
        ObjectId _id PK
        ObjectId user FK
        ObjectId lead FK
        ObjectId contact FK
        string content
        boolean pinned
        Date createdAt
        Date updatedAt
    }

    TASK {
        ObjectId _id PK
        ObjectId user FK
        ObjectId relatedLead FK
        ObjectId relatedContact FK
        string title
        string description
        string status
        string priority
        Date dueDate
        Date completedAt
        Date createdAt
        Date updatedAt
    }
```

The diagram represents the principal application fields
and logical relationships between collections.

### Database Relationships

#### User and Lead

A user can manage multiple sales leads.

Each lead references the account responsible for managing it.

#### User and Contact

A user can maintain multiple customer contacts.

Each contact is associated with its owner.

#### Lead and Note

A lead can have multiple associated notes containing
customer requirements, meeting details and sales discussions.

#### Contact and Note

Notes may reference a contact to maintain customer-specific
information.

#### Lead and Task

A lead can have multiple scheduled follow-ups throughout
its sales lifecycle.

#### Contact and Task

Tasks may also reference individual contacts.

### User-Specific Data Access

Protected database queries include the authenticated user's ID
to restrict access to owned records.

Example:

```javascript
const lead = await Lead.findOne({
    _id: leadId,
    user: req.user._id,
});
```

The backend verifies both the requested resource identifier
and the authenticated account.

### Database Indexing

Indexes support common filtering and sorting operations.

Examples include:

- User and creation date
- User and favorite contacts
- User and pinned notes
- User, task status and due date
- User and related lead
- User and related contact

Example Mongoose index:

```javascript
taskSchema.index({
    user: 1,
    status: 1,
    dueDate: 1,
});
```

### Transaction Management

Pipeline reordering uses MongoDB transactions to coordinate
multiple lead updates.

The process includes:

1. Validate incoming lead identifiers.
2. Validate stage names and card positions.
3. Reject duplicate identifiers and positions.
4. Verify ownership of submitted leads.
5. Prepare bulk update operations.
6. Execute database updates within a transaction.
7. Commit successful operations or roll back failures.

MongoDB transactions require a compatible replica set
or sharded cluster.

---

## Authentication Workflow

AI-CRM uses JWT-based authentication with bcrypt password hashing.

### Authentication Architecture

```mermaid
sequenceDiagram
    autonumber

    actor User
    participant Client as React Application
    participant Server as Express Backend
    participant DB as MongoDB
    participant JWT as JWT Library

    User->>Client: Enter email and password
    Client->>Server: POST /api/auth/login
    Server->>DB: Find user by email
    DB-->>Server: User and password hash
    Server->>Server: Verify password using bcrypt

    alt Valid credentials
        Server->>JWT: Sign authentication token
        JWT-->>Server: Signed JWT
        Server-->>Client: User information and token
        Client->>Client: Store token and update auth state
        Client-->>User: Open dashboard
    else Invalid credentials
        Server-->>Client: HTTP 401
        Client-->>User: Display login error
    end

    User->>Client: Access protected resource
    Client->>Server: Request with Bearer token
    Server->>JWT: Validate token

    alt Authorized request
        JWT-->>Server: Verified token payload
        Server->>DB: Retrieve user-owned information
        DB-->>Server: Requested information
        Server-->>Client: Successful response
    else Unauthorized request
        Server-->>Client: HTTP 401
    end
```

### Registration Process

1. The user submits registration information.
2. The backend validates required fields.
3. The email address is normalized.
4. Existing accounts are checked.
5. The password is hashed using bcrypt.
6. A user document is created.
7. A signed authentication token is generated.
8. The frontend initializes the authenticated session.

### Login Process

The backend retrieves the account associated with the
submitted email address.

The submitted password is compared with the stored hash.

After successful authentication, the backend returns
the user profile and a signed JWT.

### Protected API Requests

The frontend automatically attaches the authentication token
to outgoing API requests.

```http
Authorization: Bearer <access_token>
```

The authentication middleware verifies the token and retrieves
the associated user.

### Session Restoration

The current implementation stores the authentication token
in browser local storage.

When the application reloads:

1. The authentication context checks for a saved token.
2. The frontend requests the authenticated user profile.
3. The backend validates the token.
4. A valid session is restored.
5. Invalid authentication information is cleared.

### Password Management

Passwords are hashed before being stored in MongoDB.

The password change functionality supports updating account
credentials and requiring a new login.

---

## Artificial Intelligence Integration

AI-CRM integrates generative AI using the Groq API.

The AI functionality is accessed through protected backend
endpoints.

### AI Configuration

| Property | Value |
|---|---|
| Provider | Groq |
| Model | `openai/gpt-oss-120b` |
| Integration | Server-side API |
| Response Format | Structured JSON |
| Communication | HTTPS |
| Authentication | API Key |

### AI Processing Architecture

```mermaid
flowchart TB

    A["User Requests AI Assistance"]
    B["React AI Component"]
    C["Protected Express Endpoint"]
    D["Authentication and Input Validation"]
    E["Retrieve Relevant CRM Data"]
    F["Prepare System and User Prompts"]
    G["AI Service"]
    H["Groq Inference API"]
    I["GPT-OSS-120B"]
    J["Parse JSON Response"]
    K{"Valid Response?"}
    L["Return Structured Result"]
    M["Display AI Recommendations"]
    N["Return Controlled Error"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> H
    H --> J
    J --> K

    K -->|"Yes"| L
    K -->|"No"| N

    L --> M

    classDef client fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef server fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef model fill:#f3e8ff,stroke:#9333ea,color:#581c87
    classDef error fill:#fee2e2,stroke:#dc2626,color:#7f1d1d

    class A,B,M client
    class C,D,E,F,G,J,K,L server
    class H,I model
    class N error
```

### 1. AI Lead Analysis

The AI lead analysis feature evaluates CRM information
to generate a contextual summary and sales recommendation.

Relevant inputs may include:

- Current sales stage
- Lead priority
- Deal value
- Acquisition source
- Creation date
- Last update date

#### Example Request

```http
POST /api/ai/lead-summary
```

```json
{
  "leadId": "64b123456789abcdef123456"
}
```

#### Example Response

```json
{
  "success": true,
  "summary": "The customer has completed the initial product demonstration and is currently evaluating the proposal.",
  "riskScore": 35,
  "suggestedPriority": "High",
  "nextBestAction": "Schedule a follow-up call to address remaining questions and confirm the purchase timeline."
}
```

### 2. AI Risk Assessment

The application presents an AI-generated risk score
between 0 and 100.

| Score | Display Category |
|---|---|
| 0–32 | Low Risk |
| 33–65 | Moderate Risk |
| 66–100 | High Risk |

The score is a heuristic recommendation generated by
a language model.

It has not been calibrated as a statistical probability
of losing a deal.

### 3. AI Email Generation

The email generator creates professional email drafts
using customer context and selected communication preferences.

Potential use cases include:

- Customer follow-ups
- Meeting requests
- Product introductions
- Proposal discussions
- Thank-you messages
- Customer onboarding

#### Example Response

```json
{
  "success": true,
  "subject": "Follow-up on Our Product Demonstration",
  "body": "Dear Rahul,\n\nThank you for attending our product demonstration. Please let us know if you have any questions or would like to discuss the next steps.\n\nBest regards,\nMohan Kumar"
}
```

The generated email can be reviewed, copied and used
in an external email application.

### 4. AI Sales Insights

The AI sales insights module processes aggregated sales
and follow-up information.

It generates:

- Sales pipeline health score
- Performance observations
- Potential concerns
- Recommended business actions

#### Illustrative Output

| Metric | Example Result |
|---|---|
| Health Score | 75/100 |
| Pipeline Status | Healthy |
| Primary Concern | Overdue follow-ups |
| Recommended Action | Contact high-priority leads |
| Growth Opportunity | Increase qualified leads |

### 5. Prompt Engineering

The AI integration uses task-specific instructions to define
the expected model behavior.

Prompt design includes:

- Clearly defined model responsibilities
- Relevant CRM context
- Structured output requirements
- Response format constraints
- Instructions to avoid inventing missing information
- Instructions to treat supplied CRM fields as untrusted data

### 6. AI Response Validation

AI-generated responses are validated before being displayed
to the user.

Example validation for a lead risk score:

```javascript
if (
    !Number.isInteger(result.riskScore) ||
    result.riskScore < 0 ||
    result.riskScore > 100
) {
    return res.status(502).json({
        success: false,
        message: "Invalid AI response",
    });
}
```

Validation helps prevent malformed responses from reaching
the frontend.

### Responsible AI Usage

AI-generated content should be reviewed by the user before
making business decisions or communicating with customers.

Selected CRM information is sent to an external AI provider
when AI features are requested.

Users should consider privacy requirements before processing
real customer information.

---

## Sales Pipeline

The sales pipeline represents the progression of potential
customers through different stages of the sales process.

### Pipeline Workflow

```mermaid
flowchart TD

    A["New Lead"]
    B["Qualified"]
    C["Proposal"]
    D["Won"]
    E["Lost"]

    A -->|"Customer qualification"| B
    B -->|"Solution proposed"| C
    C -->|"Deal accepted"| D

    A -->|"Not interested"| E
    B -->|"Opportunity rejected"| E
    C -->|"Proposal declined"| E

    E -.->|"Re-engagement"| B

    classDef new fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef qualified fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    classDef proposal fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef won fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef lost fill:#fee2e2,stroke:#dc2626,color:#7f1d1d

    class A new
    class B qualified
    class C proposal
    class D won
    class E lost
```

The diagram illustrates a typical sales workflow.
The Kanban interface allows users to move leads between stages
according to their actual sales process.

### Sales Stages

| Stage | Description |
|---|---|
| New | Recently acquired opportunity |
| Qualified | Customer requirements have been evaluated |
| Proposal | A solution or quotation has been proposed |
| Won | Successfully closed deal |
| Lost | Opportunity that did not convert |

### Drag-and-Drop Processing

When a user moves a lead card:

1. The frontend identifies the destination stage.
2. Updated card positions are calculated.
3. A reorder request is sent to the backend.
4. The backend validates the submitted records.
5. Ownership and stage information are verified.
6. Relevant deal closure dates are updated.
7. Changes are persisted using a database transaction.
8. The interface reflects the saved pipeline state.

### Example Reorder Request

```http
PATCH /api/leads/reorder
```

```json
{
  "updates": [
    {
      "id": "64b123456789abcdef123456",
      "status": "Qualified",
      "order": 0
    },
    {
      "id": "64b123456789abcdef123457",
      "status": "Qualified",
      "order": 1
    }
  ]
}
```

---

## Dashboard Analytics

The dashboard consolidates customer information,
sales opportunities and follow-up activity.

### Key Performance Indicators

| KPI | Description |
|---|---|
| Revenue Won | Total value of successfully closed deals |
| Open Pipeline | Value of active sales opportunities |
| Total Leads | Number of recorded leads |
| Total Contacts | Number of customer contacts |
| Open Tasks | Follow-ups awaiting completion |
| Conversion Rate | Percentage of closed deals that were won |
| AI Health Score | AI-generated assessment of pipeline health |

### Revenue Won

```text
Revenue Won = Sum of deal values where status is Won
```

### Open Pipeline Value

```text
Open Pipeline Value =
    New Deal Value
    + Qualified Deal Value
    + Proposal Deal Value
```

### Conversion Rate

```text
Conversion Rate =
    Won Deals / (Won Deals + Lost Deals) × 100
```

When no deals have been closed, the conversion rate
is displayed as zero.

### Example Calculation

Assume a user has the following sales data:

| Stage | Deals | Total Value |
|---|---:|---:|
| New | 5 | ₹1,00,000 |
| Qualified | 3 | ₹75,000 |
| Proposal | 2 | ₹50,000 |
| Won | 6 | ₹3,00,000 |
| Lost | 2 | ₹40,000 |

The resulting metrics are:

| Metric | Result |
|---|---:|
| Total Leads | 18 |
| Revenue Won | ₹3,00,000 |
| Open Pipeline | ₹2,25,000 |
| Closed Deals | 8 |
| Conversion Rate | 75% |

### Analytics API

```http
GET /api/analytics/overview
```

The dashboard uses a centralized analytics endpoint to retrieve
the information required for its visualizations.

Revenue trend calculations use available deal closure information.
Historical won deals without recorded winning dates may contribute
to total revenue while being excluded from date-specific trends.

---

## Project Structure

```text
AI-CRM/
│
├── backend/
│   │
│   ├── controllers/
│   │   ├── aiController.js
│   │   ├── analyticsController.js
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   ├── leadController.js
│   │   ├── noteController.js
│   │   ├── pipelineController.js
│   │   ├── searchController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Contact.js
│   │   ├── Lead.js
│   │   ├── Note.js
│   │   ├── Task.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── aiRoutes.js
│   │   ├── analyticsRoutes.js
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── leadRoutes.js
│   │   ├── noteRoutes.js
│   │   ├── searchRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── services/
│   │   └── aiService.js
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   │
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   │
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── ai/
│   │   │   │   ├── AiEmailDialog.jsx
│   │   │   │   └── AiInsightsCard.jsx
│   │   │   │
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   │
│   │   │   ├── layout/
│   │   │   │   ├── AppLayout.jsx
│   │   │   │   ├── GlobalSearch.jsx
│   │   │   │   ├── NotificationBell.jsx
│   │   │   │   ├── ProtectedRoute.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── TopNav.jsx
│   │   │   │
│   │   │   ├── leads/
│   │   │   │   ├── LeadDrawer.jsx
│   │   │   │   └── LeadFormDialog.jsx
│   │   │   │
│   │   │   └── ui/
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── lib/
│   │   │   ├── api.js
│   │   │   ├── constants.js
│   │   │   ├── format.js
│   │   │   ├── services.js
│   │   │   └── utils.js
│   │   │
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   │
│   │   │   ├── Contacts.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Leads.jsx
│   │   │   ├── Notes.jsx
│   │   │   ├── Pipeline.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── Tasks.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vercel.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## API Documentation

### Base URLs

**Local Development**

```text
http://localhost:5000/api
```

**Live Backend**

```text
https://ai-crm-backend-mohan.onrender.com/api
```

### Authentication Header

Protected endpoints require a valid JWT.

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

### Authentication APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register user | Public |
| POST | `/auth/login` | Login user | Public |
| GET | `/auth/me` | Retrieve current user | Required |
| PUT | `/auth/profile` | Update profile | Required |
| PUT | `/auth/change-password` | Change password | Required |

### Lead APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/leads` | Retrieve leads |
| GET | `/leads/:id` | Retrieve individual lead |
| POST | `/leads` | Create lead |
| PUT | `/leads/:id` | Update lead |
| DELETE | `/leads/:id` | Delete lead |
| DELETE | `/leads/bulk` | Delete multiple leads |
| PATCH | `/leads/reorder` | Update pipeline positions |

### Contact APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/contacts` | Retrieve contacts |
| GET | `/contacts/:id` | Retrieve contact |
| POST | `/contacts` | Create contact |
| PUT | `/contacts/:id` | Update contact |
| DELETE | `/contacts/:id` | Delete contact |

### Notes APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/notes` | Retrieve notes |
| GET | `/notes/:id` | Retrieve note |
| POST | `/notes` | Create note |
| PUT | `/notes/:id` | Update or pin note |
| DELETE | `/notes/:id` | Delete note |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve tasks |
| GET | `/tasks/:id` | Retrieve task |
| POST | `/tasks` | Create task |
| PUT | `/tasks/:id` | Update task |
| DELETE | `/tasks/:id` | Delete task |

### Analytics APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/analytics/overview` | Retrieve dashboard analytics |

### Artificial Intelligence APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/ai/status` | Retrieve AI configuration status |
| POST | `/ai/lead-summary` | Generate lead analysis |
| POST | `/ai/generate-email` | Generate email draft |
| POST | `/ai/sales-insights` | Generate sales recommendations |

### Global Search API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/search` | Search across CRM resources |

### Example API Requests

#### Register User

```http
POST /api/auth/register
```

```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "<choose-a-unique-password>",
  "company": "Example Technologies"
}
```

#### Login User

```http
POST /api/auth/login
```

```json
{
  "email": "demo@example.com",
  "password": "<your-password>"
}
```

#### Create Lead

```http
POST /api/leads
```

```json
{
  "name": "Rahul Sharma",
  "company": "ABC Technologies",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "status": "New",
  "priority": "High",
  "source": "Website",
  "value": 50000,
  "notes": "Interested in scheduling a product demonstration."
}
```

#### Create Contact

```http
POST /api/contacts
```

```json
{
  "name": "Priya Singh",
  "company": "Example Solutions",
  "title": "Sales Manager",
  "email": "priya@example.com",
  "tags": ["Customer", "Sales"],
  "favorite": true
}
```

#### Create Note

```http
POST /api/notes
```

```json
{
  "content": "Customer requested a revised quotation.",
  "pinned": true
}
```

#### Create Follow-up

```http
POST /api/tasks
```

```json
{
  "title": "Schedule product demonstration",
  "description": "Discuss customer requirements.",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2027-01-15T10:00:00.000Z"
}
```

### Common HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 404 | Resource not found |
| 409 | Resource conflict |
| 429 | Too many requests |
| 500 | Internal server error |
| 502 | Upstream service or AI response error |

---

## Installation and Setup

### Prerequisites

Ensure the following tools and accounts are available:

- Node.js
- npm
- Git
- MongoDB Atlas account or compatible MongoDB replica set
- Groq API key

The application was developed and tested locally using
Node.js 22.20.0.

### 1. Clone the Repository

```bash
git clone https://github.com/mohan618/AI-CRM.git
```

```bash
cd AI-CRM
```

### 2. Install Backend Dependencies

```bash
cd backend
npm ci
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the backend directory using
the provided `.env.example` as a reference.

#### Windows

```cmd
copy .env.example .env
```

#### macOS / Linux

```bash
cp .env.example .env
```

Configure the required environment variables.

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
GROQ_API_KEY=your_groq_api_key
NODE_ENV=development
```

### 4. Generate a JWT Secret

Generate a random secret locally using Node.js.

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Store the generated value in the backend `.env` file.

Use a separate secret for each deployment environment.

### 5. Configure MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Assign the permissions required by the application.
4. Configure the IP access list.
5. Obtain the MongoDB connection string.
6. Update `MONGO_URI` in the backend environment.

Example connection string structure:

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/ai_crm
```

Replace all placeholders with your own configuration.

### 6. Configure Groq

1. Visit the [Groq Console](https://console.groq.com/).
2. Create an API key.
3. Add the key to the backend `.env` file.
4. Ensure your account has access to the configured AI model.

### 7. Start the Backend

```bash
node server.js
```

The backend should become available at:

```text
http://localhost:5000
```

Expected root endpoint response:

```json
{
  "success": true,
  "message": "AI-CRM Backend is Running"
}
```

### 8. Install Frontend Dependencies

Open a second terminal from the project root.

```bash
cd frontend
npm ci
```

### 9. Configure the Frontend

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api
```

### 10. Start the Frontend

```bash
npm run dev
```

Open the application in your browser.

```text
http://localhost:5173
```

### Production Build

Generate an optimized frontend build.

```bash
npm run build
```

Preview the production build locally.

```bash
npm run preview
```

If the preview server uses a different origin, update the
backend's allowed client origin accordingly.

---

## Environment Variables

### Backend Configuration

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `CLIENT_URL` | Allowed frontend origin |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT signing secret |
| `GROQ_API_KEY` | Groq API authentication |
| `NODE_ENV` | Application environment |

### Frontend Configuration

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend API base URL |

### Environment Separation

| Environment | Frontend | Backend |
|---|---|---|
| Development | Local Vite server | Local Express server |
| Production | Vercel | Render |

> [!WARNING]
> Never commit real `.env` files, database passwords, JWT secrets
> or AI provider API keys to version control.
>
> Variables prefixed with `VITE_` are exposed to the frontend.
> Only public configuration should be stored in them.

---

## Deployment Architecture

The application uses separate cloud services for the frontend,
backend, database and AI inference.

```mermaid
flowchart TB

    subgraph SOURCE["Source Control"]
        GIT["GitHub Repository"]
    end

    subgraph HOSTING["Application Hosting"]
        VERCEL["Vercel"]
        RENDER["Render"]
    end

    subgraph APPLICATION["Application Runtime"]
        USER["User Browser"]
        REACT["React Frontend"]
        EXPRESS["Express REST API"]
    end

    subgraph CLOUD["Cloud Services"]
        ATLAS[("MongoDB Atlas")]
        GROQ["Groq API"]
    end

    GIT -->|"Frontend deployment"| VERCEL
    GIT -->|"Backend deployment"| RENDER

    VERCEL -->|"Static assets"| USER
    USER <--> REACT
    RENDER -->|"Hosts"| EXPRESS
    REACT <-->|"HTTPS requests"| EXPRESS

    EXPRESS <-->|"Database operations"| ATLAS
    EXPRESS <-->|"AI inference"| GROQ

    classDef source fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef frontend fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef backend fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef cloud fill:#f3e8ff,stroke:#9333ea,color:#581c87

    class GIT source
    class VERCEL,USER,REACT frontend
    class RENDER,EXPRESS backend
    class ATLAS,GROQ cloud
```

### Frontend Deployment — Vercel

| Configuration | Value |
|---|---|
| Repository | `mohan618/AI-CRM` |
| Root Directory | `frontend` |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Deployment Branch | `main` |

Frontend production environment:

```env
VITE_API_URL=https://ai-crm-backend-mohan.onrender.com/api
```

### React Router Configuration

The frontend includes a `vercel.json` file to support
client-side routing and direct navigation to application pages.

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Backend Deployment — Render

| Configuration | Value |
|---|---|
| Service Type | Web Service |
| Runtime | Node.js |
| Root Directory | `backend` |
| Build Command | `npm ci` |
| Start Command | `node server.js` |
| Region | Singapore |
| Deployment Branch | `main` |

Production frontend origin:

```env
CLIENT_URL=https://ai-crm-nine-steel.vercel.app
```

MongoDB credentials, JWT secrets and AI provider credentials
are configured separately in the backend hosting environment.

### Database Deployment — MongoDB Atlas

MongoDB Atlas provides cloud-hosted database storage.

Network access is configured to permit the backend hosting
environment to connect to the database.

### Deployment Workflow

1. Changes are committed using Git.
2. Changes are pushed to GitHub.
3. Connected hosting platforms process eligible deployments.
4. Application dependencies are installed.
5. The frontend is built into static assets.
6. The backend connects to MongoDB Atlas.
7. The frontend communicates with the deployed REST API.
8. Application functionality is verified.

---

## Security Implementation

The application incorporates multiple security controls
across its frontend and backend.

| Security Control | Purpose |
|---|---|
| bcrypt Password Hashing | Protect stored passwords |
| JWT Authentication | Authenticate API requests |
| Protected Routes | Restrict authenticated pages |
| Resource Ownership Checks | Restrict access to user-owned records |
| Input Validation | Reject malformed requests |
| Mongoose Validation | Enforce database constraints |
| CORS Configuration | Restrict permitted browser origins |
| Helmet | Configure HTTP security headers |
| Rate Limiting | Limit excessive API requests |
| Environment Variables | Separate configuration from source code |
| AI Response Validation | Reject malformed AI responses |
| Database Transactions | Maintain consistency during pipeline updates |

### Password Protection

Passwords are hashed using bcrypt before being stored
in the database.

The default user query excludes the password field.

### Resource Ownership

Authenticated resource operations use account-specific
database filters.

This helps prevent users from accessing records belonging
to other accounts.

### API Key Management

Groq requests are executed from the backend.

The frontend communicates with protected AI endpoints
without requiring direct access to provider credentials.

### Input Validation

Backend validation includes:

- Required field checks
- Email validation
- MongoDB ObjectId validation
- Allowed sales stage validation
- Password length validation
- Data type validation
- Duplicate account detection
- AI response structure validation

### Security Considerations

Before using the application with real customer data:

- Rotate deployment credentials regularly.
- Revoke any exposed credentials immediately.
- Apply least-privilege database permissions.
- Review database network access.
- Evaluate HTTP-only cookie-based session management.
- Perform an independent application security review.
- Configure production monitoring and alerting.
- Establish database backup and recovery procedures.

---

## Performance Optimization

### 1. Route-Based Code Splitting

The frontend uses lazy loading to separate application pages
into smaller JavaScript chunks.

This allows additional page-specific code to be loaded
when required.

Example:

```javascript
import { lazy } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Leads = lazy(() => import("./pages/Leads"));
const Contacts = lazy(() => import("./pages/Contacts"));
```

### 2. Production Build Optimization

During development, the frontend was optimized using
route-based code splitting.

| Metric | Before | After |
|---|---:|---:|
| Main JavaScript Chunk | 991.68 KB | 368.85 KB |
| Main Chunk Gzip Size | 294.13 KB | 118.87 KB |
| Largest Generated JS Chunk | 991.68 KB | 396.32 KB |

The measured main JavaScript chunk decreased by approximately
62.8% after code splitting.

These measurements represent build artifact sizes.
They do not establish an equivalent improvement in total page
load time or overall application performance.

### 3. Database Query Optimization

- Targeted collection indexes
- User-specific database filters
- Selected field retrieval
- Lean Mongoose queries
- Bulk database updates
- Avoidance of unchanged pipeline writes

### 4. Centralized API Communication

The shared Axios client manages:

- Authorization headers
- API base URL
- Request timeout configuration
- Error normalization
- Response processing

### 5. Reusable UI Components

Shared components reduce duplicated implementation across pages.

Examples include:

- Buttons
- Dialogs
- Drawers
- Cards
- Input fields
- Avatars
- Badges
- Loading indicators
- Confirmation dialogs

---

## Testing and Verification

The application has been manually tested during development
and after cloud deployment.

### Functional Testing

| Module | Test Coverage | Result |
|---|---|---|
| Registration | Account creation and duplicate handling | Passed |
| Login | Valid and invalid credentials | Passed |
| Authentication | Session restoration and logout | Passed |
| Leads | Create, view, edit and delete | Passed |
| Lead Export | CSV export | Passed |
| Pipeline | Drag-and-drop and persistence | Passed |
| Contacts | CRUD and favorites | Passed |
| Notes | Create, edit, delete and pin | Passed |
| Follow-ups | Task management and completion | Passed |
| Dashboard | Analytics and database information | Passed |
| Global Search | Search and record navigation | Passed |
| Notifications | Reminder display and read status | Passed |
| Settings | Profile and password management | Passed |

### AI Feature Testing

| AI Feature | Result |
|---|---|
| Groq API Connection | Passed |
| Lead Summary Generation | Passed |
| Risk Score Generation | Passed |
| Suggested Priority | Passed |
| Next Best Action | Passed |
| Email Subject Generation | Passed |
| Email Body Generation | Passed |
| Sales Insights Generation | Passed |

### Deployment Testing

| Test | Result |
|---|---|
| Frontend Production Build | Passed |
| Backend Syntax Check | Passed |
| MongoDB Atlas Connection | Passed |
| Render Deployment | Passed |
| Vercel Deployment | Passed |
| Live Backend Response | Passed |
| Frontend and Backend Communication | Passed |
| Live Authentication | Passed |
| Live AI Features | Passed |
| Page Refresh and Session Restoration | Passed |

### Dependency Auditing

Dependency audits were performed using:

```bash
npm audit
```

At the time of verification:

| Application | Known Vulnerabilities Reported |
|---|---:|
| Frontend | 0 |
| Backend | 0 |

Dependency audit results reflect the packages and advisory
database available at the time of testing.

### Verification Commands

Frontend:

```bash
cd frontend
npm audit
npm run build
```

Backend:

```bash
cd backend
npm audit
node --check server.js
```

The testing described above is based on manual verification.
Automated integration and end-to-end test suites are planned
as future improvements.

---

## Engineering Challenges and Solutions

### 1. Maintaining Pipeline Consistency

**Challenge**

Moving sales opportunities between stages requires updating
both card ordering and deal status.

**Solution**

Implemented validated bulk database operations within MongoDB
transactions to coordinate related updates.

### 2. Preventing Stale AI Summaries

**Challenge**

Previously generated AI summaries could remain visible
when a different lead was selected.

**Solution**

Updated component lifecycle handling using lead-specific
identifiers and modification timestamps to reset relevant
AI state.

### 3. Handling AI Provider Availability

**Challenge**

AI provider access restrictions affected the initial
integration approach.

**Solution**

Integrated Groq through a dedicated backend service and
configured an available GPT-OSS model.

### 4. Managing Cross-Origin Communication

**Challenge**

The frontend and backend operate on separate cloud domains.

**Solution**

Configured the backend's permitted client origin and the
frontend's API base URL using environment variables.

### 5. Supporting Direct Page Navigation

**Challenge**

Client-side routes require appropriate hosting configuration
when users refresh or directly open nested pages.

**Solution**

Configured Vercel rewrites to serve the React application
entry point for client-side routes.

### 6. Reducing Initial JavaScript Bundle Size

**Challenge**

The original frontend production build generated a large
JavaScript bundle.

**Solution**

Implemented route-based lazy loading and separated page-specific
code into individual chunks.

### 7. Preserving Search Navigation Context

**Challenge**

Closing a record opened through global search could disrupt
the user's search workflow.

**Solution**

Updated search and record navigation behavior to restore
the search interface when appropriate.

### 8. Cloud Database Connectivity

**Challenge**

The deployed backend initially failed to establish a connection
with MongoDB Atlas.

**Solution**

Configured MongoDB Atlas network access to include the
backend hosting provider's outbound IP ranges.

---

## What I Learned

Developing AI-CRM provided practical experience in:

- Designing full-stack MERN applications
- Developing RESTful APIs
- Modeling document-based databases
- Implementing JWT authentication
- Managing user-specific authorization
- Designing reusable React components
- Managing global authentication state
- Integrating large language models
- Engineering task-specific prompts
- Validating structured AI responses
- Implementing database transactions
- Building interactive Kanban workflows
- Developing analytics dashboards
- Debugging frontend and backend integrations
- Optimizing production builds
- Managing Git repositories
- Configuring cloud deployment environments
- Troubleshooting database connectivity
- Handling cross-origin API communication

---

## Current Limitations

The following limitations apply to the current implementation:

- AI-generated recommendations may contain inaccuracies.
- AI availability depends on provider quotas and service status.
- AI risk scores are heuristic assessments.
- Email functionality generates drafts without directly sending them.
- Notifications operate within the application.
- Authentication tokens are currently stored in local storage.
- The free backend instance may experience cold starts.
- Historical deals without recorded closure dates may have
  limited representation in revenue trends.
- Advanced team collaboration is not currently available.
- Automated end-to-end testing remains a future improvement.

---

## Future Enhancements

### Artificial Intelligence

- [ ] Conversational AI assistant
- [ ] Predictive lead scoring using historical outcomes
- [ ] AI-powered revenue forecasting
- [ ] Customer sentiment analysis
- [ ] Automated follow-up recommendations
- [ ] Semantic customer search
- [ ] Customer interaction summarization

### CRM Functionality

- [ ] Team-based workspaces
- [ ] Role-based access control
- [ ] Lead assignment
- [ ] Custom sales pipeline stages
- [ ] Customer activity timeline
- [ ] File attachments
- [ ] CSV import
- [ ] Custom report generation
- [ ] Advanced filtering
- [ ] Calendar integration

### Communication

- [ ] Gmail integration
- [ ] Outlook integration
- [ ] Email delivery
- [ ] WhatsApp Business integration
- [ ] Scheduled email campaigns
- [ ] Browser push notifications

### Infrastructure and Security

- [ ] Automated API testing
- [ ] End-to-end browser testing
- [ ] Continuous integration workflows
- [ ] HTTP-only cookie authentication
- [ ] Multi-factor authentication
- [ ] Redis caching
- [ ] Docker containerization
- [ ] Centralized logging
- [ ] Application performance monitoring
- [ ] Automated database backups

---

## Use Cases

### Small Businesses

Maintain customer records, track sales opportunities and
organize follow-up activities.

### Freelancers

Manage prospective clients, project discussions, proposals
and business communications.

### Sales Professionals

Prioritize leads, organize customer interactions and monitor
deal progression.

### Startups

Track early-stage customer acquisition, sales conversion
and revenue opportunities.

### Students and Developers

Explore practical implementations of full-stack development,
database management, authentication, AI integration and
cloud deployment.

---

## Acknowledgements

The initial frontend UI was based on the following
open-source project:

- [AI CRM Dashboard UI Boilerplate — Time to Program](https://github.com/time-to-program/ai-crm-dashboard-ui-boilerplate-code)

The project was extended into a full-stack CRM application
with backend services, database integration, authentication,
AI-assisted functionality, analytics, application-specific
workflows and cloud deployment.

Additional technologies and resources:

- [React](https://react.dev/)
- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vite.dev/)
- [Groq](https://groq.com/)
- [Vercel](https://vercel.com/)
- [Render](https://render.com/)
- [Lucide](https://lucide.dev/)
- [Mermaid](https://mermaid.js.org/)

---

## Developer

<div align="center">

### Mohan Kumar

**Full-Stack Development | Artificial Intelligence | Software Engineering**

[![GitHub Profile](https://img.shields.io/badge/GitHub-mohan618-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mohan618)

[![Live Application](https://img.shields.io/badge/Explore-AI_CRM-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://ai-crm-nine-steel.vercel.app)

---

If you find this project useful, consider giving the repository a star.

⭐ Thank you for visiting AI-CRM.

</div>