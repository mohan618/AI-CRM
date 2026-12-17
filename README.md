<div align="center">



\# ⚡ AI-CRM



\### AI-Powered Customer Relationship Management System



A full-stack CRM application for managing customer relationships,

sales pipelines, follow-ups and AI-assisted sales decisions.



!\[React](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB)

!\[Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)

!\[Express](https://img.shields.io/badge/Express-000000?style=for-the-badge\&logo=express\&logoColor=white)

!\[MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)

!\[Tailwind CSS](https://img.shields.io/badge/Tailwind\_CSS-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)



!\[JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)

!\[Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)

!\[JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge\&logo=jsonwebtokens\&logoColor=white)

!\[Groq](https://img.shields.io/badge/Groq-AI\_Inference-F55036?style=for-the-badge)



\*\*Built by \[Mohan Kumar](https://github.com/mohan618)\*\*



\[Overview](#overview) •

\[Features](#features) •

\[Architecture](#system-architecture) •

\[AI Integration](#artificial-intelligence-integration) •

\[Installation](#installation-and-setup) •

\[API Documentation](#api-documentation)



</div>



\---



\## Overview



AI-CRM is a full-stack Customer Relationship Management application

built using the MERN stack and integrated with generative AI through

the Groq API.



The application provides a centralized workspace where users can

manage sales leads, maintain customer information, monitor business

performance and organize follow-up activities.



AI-assisted features help users summarize sales opportunities,

assess potential risks, generate professional emails and identify

areas of improvement in their sales pipeline.



The application also supports Indian currency formatting and

India-specific date handling for relevant business workflows.



\---



\## Table of Contents



\- \[Problem Statement](#problem-statement)

\- \[Project Objectives](#project-objectives)

\- \[Features](#features)

\- \[Technology Stack](#technology-stack)

\- \[System Architecture](#system-architecture)

\- \[Database Architecture](#database-architecture)

\- \[Authentication Workflow](#authentication-workflow)

\- \[Artificial Intelligence Integration](#artificial-intelligence-integration)

\- \[Sales Pipeline](#sales-pipeline)

\- \[Dashboard Analytics](#dashboard-analytics)

\- \[Project Structure](#project-structure)

\- \[API Documentation](#api-documentation)

\- \[Installation and Setup](#installation-and-setup)

\- \[Environment Variables](#environment-variables)

\- \[Security Implementation](#security-implementation)

\- \[Performance Optimization](#performance-optimization)

\- \[Testing and Verification](#testing-and-verification)

\- \[Current Limitations](#current-limitations)

\- \[Future Enhancements](#future-enhancements)

\- \[Acknowledgements](#acknowledgements)

\- \[Developer](#developer)



\---



\## Problem Statement



Sales teams and small businesses often manage customer information

through spreadsheets, messaging applications and disconnected tools.



This creates several challenges:



\- Difficulty tracking sales opportunities

\- Missed customer follow-ups

\- Scattered customer information

\- Limited visibility into sales performance

\- Repetitive email drafting

\- Difficulty prioritizing leads

\- Inconsistent sales reporting



AI-CRM addresses these challenges by combining customer management,

sales analytics, task management and AI-assisted recommendations

within a single application.



\---



\## Project Objectives



\- Centralize customer and sales information.

\- Simplify lead management and sales tracking.

\- Improve visibility into sales performance.

\- Reduce repetitive administrative work.

\- Assist users in prioritizing sales opportunities.

\- Provide actionable AI-generated recommendations.

\- Maintain user-specific data isolation.

\- Deliver a consistent and responsive user experience.



\---



\## Features



\### 1. Authentication and Authorization



\- User registration and login

\- JWT-based authentication

\- Password hashing using Bcrypt

\- Protected frontend routes

\- Protected backend endpoints

\- Persistent login sessions

\- Profile management

\- Password change

\- Session invalidation

\- User-specific data access



\### 2. Lead Management



\- Create, view, update and delete leads

\- Bulk lead deletion

\- Live search

\- Stage-based filtering

\- Priority filtering

\- Lead source filtering

\- Sortable columns

\- Table and card views

\- CSV export

\- Deal value management

\- Detailed lead information drawer

\- AI-assisted lead analysis



\### 3. Sales Pipeline Management



\- Interactive Kanban board

\- Drag-and-drop lead management

\- Persistent card ordering

\- Automatic lead stage updates

\- Transaction-based pipeline updates

\- Stage-wise revenue distribution

\- Open deal tracking

\- Won and lost deal management

\- Automatic deal closure date tracking

\- Win rate calculation



\### 4. Contact Management



\- Create, edit and delete contacts

\- Contact search

\- Company information

\- Job title management

\- Email and phone information

\- Contact tagging

\- Favorite contacts

\- Table and grid views

\- Contact details drawer



\### 5. Notes Management



\- Create and manage notes

\- Pin important notes

\- Link notes to sales leads

\- Search note content

\- Filter linked and unlinked notes

\- Edit and delete notes

\- View note details through global search



\### 6. Task and Follow-up Management



\- Create and schedule follow-ups

\- Due date management

\- Task priority management

\- Task completion tracking

\- Pending and in-progress statuses

\- Overdue detection

\- Due-today detection

\- Upcoming task grouping

\- Task progress visualization

\- Lead-linked follow-ups



\### 7. Dashboard and Business Analytics



\- Total revenue won

\- Open pipeline value

\- Weekly revenue

\- Revenue growth

\- Conversion rate

\- Monthly and annual trends

\- Pipeline stage distribution

\- Lead source distribution

\- Recent lead activity

\- Top open deals

\- Upcoming follow-ups

\- Overdue task statistics



\### 8. AI-Powered Sales Assistance



\- AI lead summaries

\- AI risk assessment

\- Suggested lead priority

\- Next best action recommendations

\- Personalized email generation

\- Sales pipeline analysis

\- Pipeline health score

\- AI-generated business recommendations



\### 9. Global Search



\- Search across leads, contacts, notes and tasks

\- Keyboard shortcut using Ctrl + K

\- Debounced API requests

\- Search request cancellation

\- Categorized search results

\- Record detail drawers

\- Edit and delete functionality

\- Search state preservation



\### 10. Notification System



\- Dynamic unread notification count

\- Overdue reminders

\- Due-today notifications

\- Upcoming seven-day reminders

\- Individual mark-as-read functionality

\- Mark all as read

\- Automatic notification refresh

\- User-specific browser storage

\- Automatic removal of completed task reminders



\### 11. Account Settings



\- Personal information management

\- Company information

\- Profile avatar URL

\- Password management

\- AI configuration status

\- Account information

\- Logout functionality



\---



\## Technology Stack



\### Frontend



| Technology | Purpose |

|---|---|

| React.js | Component-based user interface |

| Vite | Development server and production builds |

| Tailwind CSS | Responsive styling |

| React Router | Client-side navigation |

| Axios | HTTP requests and API integration |

| Recharts | Dashboard charts and visualizations |

| DnD Kit | Drag-and-drop sales pipeline |

| React Hook Form | Form management and validation |

| Lucide React | User interface icons |

| Sonner | Toast notifications |

| Date-fns | Date formatting and manipulation |



\### Backend



| Technology | Purpose |

|---|---|

| Node.js | JavaScript runtime |

| Express.js | REST API development |

| MongoDB Atlas | Cloud database |

| Mongoose | Database modeling and queries |

| JSON Web Tokens | Authentication |

| Bcrypt.js | Password hashing |

| Helmet | HTTP security headers |

| Express Rate Limit | API request rate limiting |

| CORS | Cross-origin request configuration |

| Dotenv | Environment variable management |



\### Artificial Intelligence



| Component | Technology |

|---|---|

| AI Inference Provider | Groq |

| Language Model | OpenAI GPT-OSS-120B |

| Integration | Server-side API |

| Response Format | Structured JSON |

| Output Validation | Backend validation |



\### Development Tools



\- Visual Studio Code

\- Git

\- GitHub

\- Thunder Client

\- MongoDB Atlas

\- npm



\---



\# System Architecture



AI-CRM follows a layered client-server architecture that separates

the presentation layer, application logic, database operations and

external AI services.



This separation makes individual modules easier to maintain,

test and extend.



\## 1. High-Level System Architecture



```mermaid

flowchart TB



&#x20;   U\["User / Sales Representative"]



&#x20;   subgraph FRONTEND\["Presentation Layer - React"]

&#x20;       UI\["Dashboard and CRM Interface"]

&#x20;       ROUTER\["React Router"]

&#x20;       AUTH\["Authentication Context"]

&#x20;       AXIOS\["Axios API Client"]

&#x20;   end



&#x20;   subgraph BACKEND\["Application Layer - Node.js and Express"]

&#x20;       API\["REST API"]

&#x20;       SECURITY\["Security Middleware"]

&#x20;       JWT\["JWT Authentication"]

&#x20;       ROUTES\["API Routes"]

&#x20;       CTRL\["Business Logic Controllers"]

&#x20;       SERVICE\["AI Service"]

&#x20;   end



&#x20;   subgraph DATABASE\["Data Layer"]

&#x20;       ORM\["Mongoose Models"]

&#x20;       DB\[("MongoDB Atlas")]

&#x20;   end



&#x20;   subgraph AI\["External AI Services"]

&#x20;       GROQ\["Groq API"]

&#x20;       MODEL\["GPT-OSS-120B"]

&#x20;   end



&#x20;   U --> UI

&#x20;   UI --> ROUTER

&#x20;   UI --> AUTH

&#x20;   ROUTER --> AXIOS

&#x20;   AUTH --> AXIOS



&#x20;   AXIOS <-->|"HTTP / JSON"| API



&#x20;   API --> SECURITY

&#x20;   SECURITY --> ROUTES

&#x20;   ROUTES -->|"Protected requests"| JWT

&#x20;   JWT --> CTRL

&#x20;   ROUTES -->|"Public requests"| CTRL



&#x20;   CTRL <-->|"Database operations"| ORM

&#x20;   ORM <--> DB



&#x20;   CTRL <--> SERVICE

&#x20;   SERVICE <-->|"Selected CRM data"| GROQ

&#x20;   GROQ <--> MODEL



&#x20;   classDef frontend fill:#dbeafe,stroke:#2563eb,color:#172554

&#x20;   classDef backend fill:#dcfce7,stroke:#16a34a,color:#14532d

&#x20;   classDef database fill:#fef3c7,stroke:#d97706,color:#78350f

&#x20;   classDef ai fill:#f3e8ff,stroke:#9333ea,color:#581c87



&#x20;   class UI,ROUTER,AUTH,AXIOS frontend

&#x20;   class API,SECURITY,JWT,ROUTES,CTRL,SERVICE backend

&#x20;   class ORM,DB database

&#x20;   class GROQ,MODEL ai

```



\## Architecture Explanation



\### Presentation Layer



The frontend is developed using React and Tailwind CSS.



It handles:



\- User interaction

\- Page navigation

\- Form submission

\- Application state

\- Dashboard visualization

\- Search and notification interfaces



React Router manages navigation while React Context maintains

the authenticated user's state.



\### API Communication Layer



Axios provides a shared HTTP client that communicates with

the backend REST API.



It handles:



\- API request configuration

\- Automatic JWT attachment

\- Response processing

\- Request timeouts

\- Authentication error handling



\### Application Layer



The backend is implemented using Node.js and Express.



It handles incoming requests, validates data, authenticates

users and executes business logic.



The application uses separate controllers for authentication,

leads, contacts, notes, tasks, analytics, search and AI operations.



\### Security Layer



Security middleware applies request limits and HTTP security

headers.



Protected endpoints verify the user's JWT before executing

sensitive operations.



Database queries use the authenticated user's identity to

restrict record access.



\### Data Layer



MongoDB Atlas stores application data.



Mongoose provides:



\- Schema definitions

\- Data validation

\- Database indexes

\- Document relationships

\- Query operations

\- Transactions for pipeline updates



\### Artificial Intelligence Layer



The AI service communicates with Groq through the backend.



Selected CRM information is prepared for the language model,

which generates structured responses.



The backend processes the AI output before returning it to

the frontend.



The Groq API key remains on the server.



\---



\# Database Architecture



AI-CRM uses a document-oriented MongoDB database with five

primary collections.



\## 2. Entity Relationship Diagram



```mermaid

erDiagram



&#x20;   USER ||--o{ LEAD : owns

&#x20;   USER ||--o{ CONTACT : owns

&#x20;   USER ||--o{ NOTE : owns

&#x20;   USER ||--o{ TASK : owns



&#x20;   LEAD o|--o{ NOTE : linked\_to

&#x20;   CONTACT o|--o{ NOTE : linked\_to



&#x20;   LEAD o|--o{ TASK : related\_to

&#x20;   CONTACT o|--o{ TASK : related\_to



&#x20;   USER {

&#x20;       ObjectId \_id PK

&#x20;       string name

&#x20;       string email UK

&#x20;       string password

&#x20;       string company

&#x20;       string avatar

&#x20;       string role

&#x20;       Date createdAt

&#x20;       Date updatedAt

&#x20;   }



&#x20;   LEAD {

&#x20;       ObjectId \_id PK

&#x20;       ObjectId user FK

&#x20;       string name

&#x20;       string company

&#x20;       string email

&#x20;       string phone

&#x20;       string status

&#x20;       string priority

&#x20;       string source

&#x20;       number value

&#x20;       string notes

&#x20;       number order

&#x20;       Date createdAt

&#x20;       Date updatedAt

&#x20;   }



&#x20;   CONTACT {

&#x20;       ObjectId \_id PK

&#x20;       ObjectId user FK

&#x20;       string name

&#x20;       string title

&#x20;       string company

&#x20;       string email

&#x20;       string phone

&#x20;       string\[] tags

&#x20;       string notes

&#x20;       boolean favorite

&#x20;       Date createdAt

&#x20;       Date updatedAt

&#x20;   }



&#x20;   NOTE {

&#x20;       ObjectId \_id PK

&#x20;       ObjectId user FK

&#x20;       ObjectId lead FK

&#x20;       ObjectId contact FK

&#x20;       string content

&#x20;       boolean pinned

&#x20;       Date createdAt

&#x20;       Date updatedAt

&#x20;   }



&#x20;   TASK {

&#x20;       ObjectId \_id PK

&#x20;       ObjectId user FK

&#x20;       ObjectId relatedLead FK

&#x20;       ObjectId relatedContact FK

&#x20;       string title

&#x20;       string description

&#x20;       string priority

&#x20;       string status

&#x20;       Date dueDate

&#x20;       Date completedAt

&#x20;       Date createdAt

&#x20;       Date updatedAt

&#x20;   }

```



The diagram shows the main application fields and logical

document references.



\## Database Relationship Explanation



\### User Collection



Stores authentication credentials and account information.



A single user can own multiple leads, contacts, notes and tasks.



\### Lead Collection



Stores potential customers and sales opportunities, including

deal value, sales stage, source and priority.



The lead order field maintains the position of cards within

the Kanban pipeline.



\### Contact Collection



Stores customer contact information, company details, tags

and favorite status.



\### Note Collection



Stores written information associated with customer

interactions.



A note can optionally reference a lead or contact.



\### Task Collection



Stores follow-up activities, deadlines, priorities and

completion information.



Tasks can optionally reference leads and contacts.



\### Data Isolation



Each user-owned document contains a user reference.



For example, retrieving a lead uses both its document ID

and the authenticated user's ID.



```javascript

const lead = await Lead.findOne({

&#x20;   \_id: leadId,

&#x20;   user: req.user.\_id,

});

```



This ensures that the query only returns a lead belonging

to the authenticated user.



\---



\# Authentication Workflow



The application uses JWT-based authentication to protect

CRM resources.



\## 3. Authentication Sequence Diagram



```mermaid

sequenceDiagram

&#x20;   autonumber



&#x20;   actor User

&#x20;   participant UI as React Frontend

&#x20;   participant API as Express Backend

&#x20;   participant DB as MongoDB Atlas



&#x20;   User->>UI: Enter email and password

&#x20;   UI->>API: POST /api/auth/login



&#x20;   API->>DB: Find user by email

&#x20;   DB-->>API: Return user and password hash



&#x20;   API->>API: Verify password using Bcrypt



&#x20;   alt Valid credentials



&#x20;       API->>API: Generate signed JWT

&#x20;       API-->>UI: Return token and user details

&#x20;       UI->>UI: Store authentication token

&#x20;       UI-->>User: Display dashboard



&#x20;       User->>UI: Request CRM data

&#x20;       UI->>API: Send request with Bearer token



&#x20;       API->>API: Verify JWT and authenticated user



&#x20;       API->>DB: Fetch user-owned records

&#x20;       DB-->>API: Return authorized records



&#x20;       API-->>UI: Return JSON response

&#x20;       UI-->>User: Display CRM information



&#x20;   else Invalid credentials



&#x20;       API-->>UI: Return 401 Unauthorized

&#x20;       UI-->>User: Display authentication error



&#x20;   end

```



\## Authentication Process



1\. The user submits login credentials.

2\. The backend retrieves the corresponding user.

3\. Bcrypt compares the password against its stored hash.

4\. The backend generates a signed JWT.

5\. The frontend stores the authentication token.

6\. Axios attaches the token to subsequent requests.

7\. Authentication middleware validates protected requests.

8\. Controllers retrieve records belonging to the user.



The current frontend stores the JWT in localStorage.



\---



\# Artificial Intelligence Integration



AI-CRM integrates generative AI through Groq to assist users

with sales analysis and customer communication.



\## 4. AI Processing Architecture



```mermaid

flowchart TD



&#x20;   A\["User requests AI assistance"]



&#x20;   B{"Select AI feature"}



&#x20;   C\["Lead Summary"]

&#x20;   D\["Email Generator"]

&#x20;   E\["Sales Insights"]



&#x20;   F\["Express AI Controller"]



&#x20;   G\["Authenticate user and validate request"]



&#x20;   H\[("MongoDB Atlas")]



&#x20;   I\["Prepare relevant CRM information"]



&#x20;   J\["Construct system and user prompts"]



&#x20;   K\["Groq Inference API"]



&#x20;   L\["GPT-OSS-120B"]



&#x20;   M\["Structured AI response"]



&#x20;   N{"Valid response?"}



&#x20;   O\["Return processed JSON"]



&#x20;   P\["Return controlled error"]



&#x20;   Q\["Display AI results"]



&#x20;   A --> B



&#x20;   B --> C

&#x20;   B --> D

&#x20;   B --> E



&#x20;   C --> F

&#x20;   D --> F

&#x20;   E --> F



&#x20;   F --> G

&#x20;   G --> H

&#x20;   H --> I



&#x20;   I --> J

&#x20;   J --> K

&#x20;   K --> L

&#x20;   L --> M



&#x20;   M --> N



&#x20;   N -->|Yes| O

&#x20;   N -->|No| P



&#x20;   O --> Q



&#x20;   classDef input fill:#dbeafe,stroke:#2563eb,color:#172554

&#x20;   classDef process fill:#dcfce7,stroke:#16a34a,color:#14532d

&#x20;   classDef model fill:#f3e8ff,stroke:#9333ea,color:#581c87

&#x20;   classDef output fill:#fef3c7,stroke:#d97706,color:#78350f

&#x20;   classDef failure fill:#fee2e2,stroke:#dc2626,color:#7f1d1d



&#x20;   class A,B,C,D,E input

&#x20;   class F,G,H,I,J process

&#x20;   class K,L,M model

&#x20;   class N,O,Q output

&#x20;   class P failure

```



\## AI Workflow Explanation



\### Step 1 — User Request



The user selects an AI feature from the application.



Available actions include lead analysis, email generation

and sales pipeline analysis.



\### Step 2 — Authentication and Data Retrieval



The backend validates the request and retrieves relevant

information belonging to the authenticated user.



\### Step 3 — Prompt Construction



The application prepares instructions and selected CRM data

for the language model.



The prompt specifies the expected response structure,

business context and output requirements.



\### Step 4 — AI Inference



The backend sends the prepared request to Groq.



The configured language model processes the information

and generates a response.



\### Step 5 — Response Validation



The backend processes the generated response and validates

required fields before returning the result.



\### Step 6 — User Interface



The frontend displays the generated recommendations,

analysis or editable email draft.



\## AI Features



\### AI Lead Summary



Analyzes available lead information such as:



\- Sales stage

\- Deal value

\- Priority

\- Lead source

\- Record timestamps



Example response:



```json

{

&#x20; "success": true,

&#x20; "summary": "The lead is qualified and may benefit from a tailored product demonstration.",

&#x20; "riskScore": 35,

&#x20; "suggestedPriority": "High",

&#x20; "nextBestAction": "Schedule a product demonstration and confirm the customer's requirements."

}

```



\### AI Email Generator



Generates professional email drafts based on the selected

lead, communication purpose and tone.



Supported purposes:



\- Follow-up

\- Sales pitch

\- Meeting request

\- Re-engagement

\- Thank-you email



Supported tones:



\- Friendly and professional

\- Formal

\- Concise and direct

\- Warm and casual



Generated emails can be edited and copied before use.



\### AI Sales Insights



Analyzes available sales pipeline information to generate:



\- Pipeline health score

\- Performance observations

\- Potential sales risks

\- Follow-up recommendations

\- Pipeline improvement suggestions



Example response:



```json

{

&#x20; "success": true,

&#x20; "healthScore": 75,

&#x20; "headline": "Strong sales conversion with follow-up delays",

&#x20; "insights": \[

&#x20;   "Several opportunities are approaching closure.",

&#x20;   "Overdue follow-ups require attention."

&#x20; ],

&#x20; "recommendations": \[

&#x20;   "Prioritize overdue customer interactions.",

&#x20;   "Increase the number of qualified opportunities."

&#x20; ]

}

```



These examples illustrate the expected response format.



AI-generated scores are heuristic assessments and should

be interpreted with human judgment.



\---



\# Sales Pipeline



The sales pipeline provides a visual representation of

customer progress through different sales stages.



```mermaid

flowchart LR



&#x20;   A\["New"] --> B\["Qualified"]

&#x20;   B --> C\["Proposal"]



&#x20;   C --> D\["Won"]

&#x20;   C --> E\["Lost"]



&#x20;   B --> E



&#x20;   style A fill:#dbeafe,stroke:#2563eb,color:#172554

&#x20;   style B fill:#ede9fe,stroke:#7c3aed,color:#4c1d95

&#x20;   style C fill:#ffedd5,stroke:#ea580c,color:#7c2d12

&#x20;   style D fill:#dcfce7,stroke:#16a34a,color:#14532d

&#x20;   style E fill:#fee2e2,stroke:#dc2626,color:#7f1d1d

```



The diagram illustrates a typical sales journey.

Users can move cards between available stages.



| Stage | Description |

|---|---|

| New | A newly identified opportunity |

| Qualified | A potential customer with relevant requirements |

| Proposal | Pricing or a proposal has been shared |

| Won | The deal has been successfully closed |

| Lost | The opportunity has been closed unsuccessfully |



\### Pipeline Update Process



1\. The user drags a lead to another stage.

2\. The frontend calculates updated card positions.

3\. The backend validates the submitted updates.

4\. Ownership and record existence are verified.

5\. Database updates are executed within a transaction.

6\. The updated pipeline is reflected in the application.



\---



\# Dashboard Analytics



The dashboard provides a consolidated view of business

performance using information stored in MongoDB.



\## Key Performance Indicators



| KPI | Description |

|---|---|

| Total Leads | Number of available leads |

| Open Pipeline | Combined value of active opportunities |

| Revenue Won | Combined value of won deals |

| Open Deals | Number of active sales opportunities |

| Won Deals | Number of successfully closed deals |

| Lost Deals | Number of unsuccessful deals |

| Conversion Rate | Percentage of closed deals that were won |

| Weekly Revenue | Value of deals won during the current week |

| Open Tasks | Number of incomplete tasks |

| Overdue Tasks | Incomplete tasks past their due date |



\### Conversion Rate



```text

Conversion Rate = Won Deals / (Won Deals + Lost Deals) × 100

```



Example:



```text

Won Deals  = 8

Lost Deals = 2



Conversion Rate = 8 / 10 × 100



Conversion Rate = 80%

```



\### Pipeline Value



```text

Open Pipeline Value =

New Deal Value

\+ Qualified Deal Value

\+ Proposal Deal Value

```



\### Revenue Won



```text

Revenue Won = Sum of all won deal values

```



Deals without recorded closure dates are included in

overall revenue where applicable and excluded from

date-specific revenue trends.



\---



\# Project Structure



```text

AI-CRM/

│

├── backend/

│   ├── config/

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

│   │   ├── User.js

│   │   ├── Lead.js

│   │   ├── Contact.js

│   │   ├── Note.js

│   │   └── Task.js

│   │

│   ├── routes/

│   ├── services/

│   │   └── aiService.js

│   │

│   ├── utils/

│   ├── package.json

│   ├── package-lock.json

│   └── server.js

│

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── assets/

│   │   ├── components/

│   │   │   ├── ai/

│   │   │   ├── common/

│   │   │   ├── dashboard/

│   │   │   ├── layout/

│   │   │   ├── leads/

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

│   │   │   ├── Dashboard.jsx

│   │   │   ├── Leads.jsx

│   │   │   ├── Contacts.jsx

│   │   │   ├── Pipeline.jsx

│   │   │   ├── Notes.jsx

│   │   │   ├── Tasks.jsx

│   │   │   └── Settings.jsx

│   │   │

│   │   ├── App.jsx

│   │   └── main.jsx

│   │

│   ├── package.json

│   └── vite.config.js

│

├── .gitignore

└── README.md

```



\---



\# API Documentation



\## Authentication



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/auth/register` | Register user |

| POST | `/api/auth/login` | Authenticate user |

| GET | `/api/auth/me` | Retrieve current user |

| PUT | `/api/auth/profile` | Update profile |

| PUT | `/api/auth/change-password` | Change password |



\## Leads



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/leads` | Retrieve leads |

| GET | `/api/leads/:id` | Retrieve a lead |

| POST | `/api/leads` | Create lead |

| PUT | `/api/leads/:id` | Update lead |

| DELETE | `/api/leads/:id` | Delete lead |

| DELETE | `/api/leads/bulk` | Delete multiple leads |

| PATCH | `/api/leads/reorder` | Update pipeline positions |



\## Contacts



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/contacts` | Retrieve contacts |

| GET | `/api/contacts/:id` | Retrieve a contact |

| POST | `/api/contacts` | Create contact |

| PUT | `/api/contacts/:id` | Update contact |

| DELETE | `/api/contacts/:id` | Delete contact |



\## Notes



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/notes` | Retrieve notes |

| POST | `/api/notes` | Create note |

| PUT | `/api/notes/:id` | Update note |

| DELETE | `/api/notes/:id` | Delete note |



\## Tasks



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/tasks` | Retrieve tasks |

| GET | `/api/tasks/:id` | Retrieve a task |

| POST | `/api/tasks` | Create task |

| PUT | `/api/tasks/:id` | Update task |

| DELETE | `/api/tasks/:id` | Delete task |



\## Artificial Intelligence



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/ai/status` | AI configuration status |

| POST | `/api/ai/lead-summary` | Generate lead analysis |

| POST | `/api/ai/generate-email` | Generate email draft |

| POST | `/api/ai/sales-insights` | Generate sales insights |



\## Other Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/analytics/overview` | Dashboard analytics |

| GET | `/api/search?q=keyword` | Global search |

| GET | `/api/health` | Server and database health |



Protected endpoints require a valid authorization header.



```http

Authorization: Bearer YOUR\_ACCESS\_TOKEN

```



\---



\# Installation and Setup



\## Prerequisites



\- Node.js 22.20.0 or a compatible version

\- npm

\- Git

\- MongoDB Atlas account

\- Groq API key



\## 1. Clone the Repository



```bash

git clone https://github.com/mohan618/AI-CRM.git

cd AI-CRM

```



\## 2. Install Backend Dependencies



```bash

cd backend

npm ci

```



Create a `.env` file inside the backend directory and

configure the required environment variables.



Configure MongoDB Atlas network access and database

credentials for your development environment.



\## 3. Start Backend Server



```bash

node server.js

```



Backend server:



```text

http://localhost:5000

```



Health check:



```text

http://localhost:5000/api/health

```



\## 4. Install Frontend Dependencies



Open another terminal inside the project root.



```bash

cd frontend

npm ci

```



\## 5. Start Frontend Server



```bash

npm run dev

```



Frontend application:



```text

http://localhost:5173

```



\## 6. Production Build



Run the following command inside the frontend directory.



```bash

npm run build

```



The production build is generated inside `frontend/dist`.



\---



\# Environment Variables



\## Backend



Create a file named `backend/.env`.



```env

PORT=5000

CLIENT\_URL=http://localhost:5173

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secure\_random\_secret

GROQ\_API\_KEY=your\_groq\_api\_key

```



| Variable | Description |

|---|---|

| PORT | Backend server port |

| CLIENT\_URL | Allowed frontend origin |

| MONGO\_URI | MongoDB database connection string |

| JWT\_SECRET | Secret used for signing authentication tokens |

| GROQ\_API\_KEY | Server-side AI API credential |



\## Frontend



Create a file named `frontend/.env` if a custom API

address is required.



```env

VITE\_API\_URL=http://localhost:5000/api

```



Never commit real credentials or private environment files

to version control.



Only public configuration values should be exposed through

frontend environment variables.



\---



\# Security Implementation



| Security Feature | Implementation |

|---|---|

| Authentication | JSON Web Tokens |

| Password Protection | Bcrypt hashing |

| Route Protection | Authentication middleware |

| Data Isolation | User ownership checks |

| HTTP Headers | Helmet |

| API Protection | Express Rate Limit |

| Cross-Origin Access | CORS configuration |

| Input Validation | Controller and schema validation |

| Secret Management | Environment variables |

| Request Protection | JSON request size limits |

| AI Response Handling | Structured response validation |



\## API Rate Limits



| Endpoint | Configured Limit |

|---|---|

| General API | 1,000 requests per 15 minutes |

| Login | 10 failed attempts per 15 minutes |

| Registration | 10 requests per hour |

| Password change | 10 requests per 15 minutes |

| AI endpoints | 15 requests per minute |



Rate limits are currently IP-based and use in-memory storage.



A distributed rate-limit store and appropriate proxy

configuration should be considered for multi-instance

production deployments.



\---



\# Performance Optimization



The application includes several performance improvements.



\- React lazy loading

\- Route-based code splitting

\- Suspense loading fallbacks

\- Debounced search requests

\- Cancellation of stale requests

\- MongoDB indexes

\- Transaction-based pipeline updates

\- Removal of unused mock data

\- Removal of unused AI dependencies



\## Build Optimization Results



| Metric | Before | After |

|---|---:|---:|

| Main JavaScript bundle | 996.85 KB | 368.85 KB |

| Main compressed JavaScript bundle | 295.97 KB | 118.87 KB |

| Largest JavaScript chunk | 996.85 KB | 396.32 KB |

| Build chunk-size warnings | 1 | 0 |



The main JavaScript bundle was reduced by approximately

63% during local development.



These measurements describe generated bundle sizes.

Actual browser loading performance depends on network

conditions, caching and the requested application route.



\---



\# Testing and Verification



The following features were manually tested during

local development.



| Module | Status |

|---|---|

| User Registration | ✅ Passed |

| Login and Logout | ✅ Passed |

| Password Change | ✅ Passed |

| Protected Routes | ✅ Passed |

| Lead Management | ✅ Passed |

| Bulk Lead Deletion | ✅ Passed |

| Pipeline Drag and Drop | ✅ Passed |

| Contact Management | ✅ Passed |

| Notes Management | ✅ Passed |

| Follow-up Management | ✅ Passed |

| Dashboard Analytics Checks | ✅ Passed |

| AI Lead Summary | ✅ Passed |

| AI Email Generation | ✅ Passed |

| AI Sales Insights | ✅ Passed |

| Global Search | ✅ Passed |

| Notification System | ✅ Passed |

| User Data Isolation Checks | ✅ Passed |

| Frontend Production Build | ✅ Passed |

| Backend Entry-Point Syntax | ✅ Passed |



\### Dependency Audit



At the time of the latest local verification:



\- Frontend npm audit reported zero known vulnerabilities.

\- Backend npm audit reported zero known vulnerabilities.



Automated testing and independent security assessment

remain future improvements.



\---



\# Current Limitations



\- Notification read status is stored locally per browser.

\- Email generation produces editable drafts without automatic delivery.

\- AI features depend on external API availability and usage limits.

\- AI-generated risk scores are not statistically calibrated predictions.

\- Rate limiting currently uses in-memory storage.

\- Cross-device notification synchronization is pending.

\- Automated test coverage is pending.



\---



\# Future Enhancements



\- \[ ] Role-based access control

\- \[ ] Multi-user team collaboration

\- \[ ] Organization-level workspaces

\- \[ ] Automatic email delivery

\- \[ ] WhatsApp integration

\- \[ ] Google Calendar integration

\- \[ ] Real-time notifications using WebSockets

\- \[ ] AI-powered sales forecasting

\- \[ ] AI chatbot for CRM queries

\- \[ ] Advanced sales reports

\- \[ ] PDF report generation

\- \[ ] Lead import through CSV

\- \[ ] Dark mode

\- \[ ] Automated unit and integration testing

\- \[ ] Continuous integration and deployment



\---



\# Acknowledgements



The initial frontend interface was based on the following

openly available UI boilerplate:



\[AI CRM Dashboard UI Boilerplate by Time To Program](https://github.com/time-to-program/ai-crm-dashboard-ui-boilerplate-code)



The project was extended with a Node.js backend,

MongoDB database integration, authentication,

persistent CRUD operations, AI-powered functionality,

dashboard analytics, global search, notifications,

security middleware and performance improvements.



\---



\# Developer



\## Mohan Kumar



\*\*Netaji Subhas University of Technology (NSUT)\*\*



Full-Stack Development | Artificial Intelligence | Software Engineering



\[!\[GitHub](https://img.shields.io/badge/GitHub-mohan618-181717?style=for-the-badge\&logo=github\&logoColor=white)](https://github.com/mohan618)



\---



<div align="center">



\*\*AI-CRM\*\*



Built with React, Node.js, MongoDB and Generative AI.



</div>

