# 🎁 GiftCircle

<div align="center">

**Give Together. Celebrate Together.**

*A social group-gifting and contribution management platform.*

</div>

---

## 💝 About

GiftCircle brings people together to celebrate special moments through organized group gifting and shared contributions.

Whether it's a birthday, wedding, graduation, or a meaningful cause, GiftCircle makes collecting contributions, managing shared gifts, and tracking progress easier.

**One circle. Many contributions. One beautiful celebration.**

## ✨ Features

| Feature | Description |
|:---|:---|
| 🎁 Gift Circles | Create circles and invite friends to contribute. |
| 💰 Contribution Tracker | Track contributions, goals, and collection progress. |
| 💳 Social Payments | Simulated send and request money features. |
| 📝 Wishlists | Create and share personal gift wishlists. |
| 🎉 Secret Santa | Organize gift exchanges with random assignments. |
| ❤️ Fundraising | Create campaigns for approved causes. |
| 🔔 Notifications | Receive updates and reminders. |

## 🏗️ System Architecture

GiftCircle follows a client-server architecture, separating the frontend application from the backend API.

```text
GiftCircle/
│
├── client/
│   └── giftcircle-ui/
│       ├── public/
│       └── src/
│           ├── app/
│           ├── components/
│           │   ├── brand/
│           │   ├── layout/
│           │   ├── sections/
│           │   ├── three/
│           │   └── ui/
│           ├── pages/
│           └── styles/
│
├── server/
│   └── GiftCircle.API/
│
├── README.md
└── .gitignore
```

## 💻 Technology Stack

### Frontend

| Technology | Purpose |
|:---|:---|
| React 19 | User interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS | Styling and responsive design |
| Three.js | 3D graphics |
| React Three Fiber | React-based 3D rendering |
| Drei | 3D utilities |
| Framer Motion | Animations |
| React Router | Client-side navigation |
| Axios | API communication |
| Lucide React | Icons |

### Backend

| Technology | Purpose |
|:---|:---|
| ASP.NET Core Web API | Backend services |
| C# | Backend programming |
| Entity Framework Core | ORM |
| Microsoft SQL Server | Database |
| ASP.NET Core Identity | Authentication |
| JWT | Token-based authentication |
| SSLCOMMERZ Sandbox | Payment integration testing |

*Backend integrations and database functionality are subject to implementation.*

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- .NET SDK
- Microsoft SQL Server (when database integration is implemented)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/IsratHossainSnigdha/GiftCircle.git
cd GiftCircle
```

### 2. Run the frontend

```bash
cd client/giftcircle-ui
npm install
npm run dev
```

### 3. Run the backend

Open another terminal:

```bash
cd server/GiftCircle.API
dotnet restore
dotnet run
```

## 📊 Development Progress

- [x] GitHub repository setup
- [x] React frontend scaffold
- [x] ASP.NET Core Web API scaffold
- [x] Swagger configuration
- [x] Premium React + TypeScript homepage
- [x] Custom 3D gift animation
- [x] Responsive navigation
- [x] How It Works section
- [ ] SQL Server database connection
- [ ] User registration and authentication
- [ ] User profile management
- [ ] GiftCircle creation and joining
- [ ] Contribution management
- [ ] SSLCOMMERZ sandbox integration
- [ ] Wishlist management
- [ ] Secret Santa
- [ ] Fundraising campaigns
- [ ] Notifications
- [ ] Testing and deployment

## 👥 Meet the Team

| Student ID | Team Member |
|:---|:---|
| 20230204002 | Talha Osman Morshed |
| 20230204012 | Israt Hossain Snigdha |
| 20230204017 | Ishrat Jahan Ifa |
| 20230204116 | Irin Rahman Ratri |

**Course:** CSE 3224 — Information System Design & Software Engineering Lab

**Department:** Computer Science and Engineering

**University:** Ahsanullah University of Science and Technology

---

<details>
<summary>🎯 Our Vision</summary>

To make group gifting more organized, transparent, and accessible while helping people celebrate meaningful moments together.

</details>

<details>
<summary>🔐 Payment & Security</summary>

SSLCOMMERZ Sandbox is intended for testing payment integration. Social send/request money features are simulated. The prototype does not provide a real user-to-user wallet or payout service.

</details>

<details>
<summary>📌 Project Information</summary>

Developed as part of the CSE 3224 Information System Design & Software Engineering Lab course at AUST.

</details>

<div align="center">

**Made with ❤️ by Team GiftCircle**

*Give Together. Celebrate Together.*

</div>