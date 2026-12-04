
# ✦ FolioSpace — Portfolio Builder

A full-stack web application that helps users create, customize, publish, and share professional portfolios without writing code.

## ✨ Features

- 🔐 User authentication with Supabase
- 📊 Personal dashboard to manage portfolios
- 📝 Create and edit portfolio details
- 🎨 Three portfolio templates: Modern, Minimal, and Creative
- 💼 Add, edit, and delete projects
- 🚀 Publish and unpublish portfolios
- 🔗 Share portfolios using unique public URLs
- 📱 Responsive user interface

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js

**Database & Authentication**
- Supabase

**Tools**
- Git
- GitHub
- VS Code

## 📁 Project Structure

```text
FolioSpace/
├── public/
├── src/
│   ├── components/
│   ├── App.jsx
│   └── ...
├── server/
│   ├── server.js
│   ├── supabase.js
│   └── package.json
├── .gitignore
├── package.json
└── vite.config.js
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account

### 1. Clone the repository

```bash
git clone https://github.com/Sahil-Parate03/FolioSpace.git
cd FolioSpace
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

### 4. Start the frontend

```bash
npm run dev
```

### 5. Configure the backend

Open another terminal:

```bash
cd server
npm install
```

Create `server/.env`:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

### 6. Start the backend

```bash
node server.js
```

## 🔒 Security

- Environment variables are excluded from version control.
- Never commit passwords, private keys, or secret credentials.

## 👨‍💻 Author

**Sahil Parate**

- GitHub: [Sahil-Parate03](https://github.com/Sahil-Parate03)

---

<p align="center">
  Built with ✦ and curiosity.
</p>
