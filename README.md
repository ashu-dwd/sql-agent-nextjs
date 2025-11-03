<!-- PROJECT BANNER -->
<p align="center">
  <img src="public/screenshot.png" alt="Talk to Database AI Banner" width="600"/>
</p>

<h1 align="center">Talk to Database AI</h1>

<p align="center">
  <b>Conversational AI for your database. Query, explore, and manage your data with a beautiful chat interface powered by Gemini and Next.js.</b>
</p>

<p align="center">
  <a href="https://github.com/ashu-dwd/sql-agent-nextjs/stargazers"><img src="https://img.shields.io/github/stars/ashu-dwd/sql-agent-nextjs?style=social" alt="Stars"></a>
  <a href="https://github.com/ashu-dwd/sql-agent-nextjs/issues"><img src="https://img.shields.io/github/issues/ashu-dwd/sql-agent-nextjs?color=blue" alt="Issues"></a>
  <a href="https://github.com/ashu-dwd/sql-agent-nextjs/network/members"><img src="https://img.shields.io/github/forks/ashu-dwd/sql-agent-nextjs?color=blue" alt="Forks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License"></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Built%20with-Next.js-000?logo=next.js" alt="Next.js"></a>
  <a href="https://sqlite.org/"><img src="https://img.shields.io/badge/Database-SQLite-003B57?logo=sqlite" alt="SQLite"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Styled%20with-TailwindCSS-38B2AC?logo=tailwindcss" alt="TailwindCSS"></a>
</p>

---

## 🌟 Overview

**Talk to Database AI** is a modern, open-source web app that lets you interact with your database using natural language. Powered by Gemini and Next.js, it provides a beautiful, markdown-enabled chat interface for querying, exploring, and managing your SQLite database.

---

## ✨ Features

- 💬 **Conversational SQL**: Chat with an AI assistant to generate, run, and explain SQL queries.
- 🗂️ **Schema Explorer**: Instantly view your database schema with a single click.
- 🎨 **Modern UI/UX**: Responsive, mobile-friendly design with avatars, message bubbles, and dark mode.
- 📝 **Markdown Support**: Use markdown for rich text, code blocks, and tables in chat.
- 📦 **Collapsible Tool Outputs**: Tool results are shown in elegant, expandable accordions.
- ⚡ **Live Feedback**: Loading indicators and smooth animations for a delightful experience.
- 🔒 **Secure**: No raw HTML rendering, safe markdown, and environment-based secrets.
- 🛠️ **Easy Setup**: Works out of the box with Next.js, Drizzle ORM, and Tailwind CSS.

---

## 📸 Screenshots

<p align="center">
  <img src="public/screenshot.png" alt="Talk to Database AI Screenshot" width="600"/>
</p>

---

## 🧩 How It Works

```mermaid
graph TD
    User[User] -->|Types question| ChatUI[Chat UI]
    ChatUI -->|Sends message| API[Next.js API Route]
    API -->|Uses Gemini AI| Gemini[Google Gemini]
    API -->|Uses Drizzle ORM| DB[SQLite Database]
    API -->|Returns result| ChatUI
    ChatUI -->|Renders markdown, tool accordions| User
```

- **User**: Types a question or SQL query in the chat.
- **Chat UI**: Sends the message to the backend, displays responses with markdown and tool outputs.
- **API Route**: Handles chat logic, calls Gemini for AI, Drizzle for database.
- **Gemini**: Generates SQL, explanations, and answers.
- **Database**: Executes queries and returns results.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ashu-dwd/sql-agent-nextjs.git
cd sql-agent-nextjs
```

### 2. Install dependencies

```bash
npm install
# or
pnpm install
```

### 3. Configure Environment

Create a `.env.local` file in the root directory and add your database and API keys:

```env
TURSO_DATABASE_URL=your_turso_db_url
TURSO_AUTH_TOKEN=your_turso_auth_token
GOOGLE_GENERATIVE_AI_API_KEY=your_google_gemini_api_key
```

### 4. Run Database Migrations & Seed

```bash
npm run db:migrate
npm run db:seed
```

### 5. Start the Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to use the app.

---

## 💡 Usage Tips

- **Markdown**: Use markdown for formatting, code, and tables in chat.
- **Tool Outputs**: Click "Show DB Tool Output" or "Show Schema Tool Output" to expand/collapse results.
- **Dark Mode**: The UI automatically adapts to your system theme.
- **Database**: All queries are run against your configured SQLite database.

---

## 🛠️ Tech Stack

- **Next.js** (App Router)
- **React** (with hooks)
- **Drizzle ORM** & **@libsql/client**
- **Tailwind CSS** for styling
- **react-markdown** for markdown rendering
- **Heroicons** for icons
- **Gemini (Google AI)** for chat intelligence

---

## 🧑‍💻 Customization

- **Change Theme**: Edit Tailwind config or tweak classes for your brand.
- **Add Tools**: Extend the API route to add more database tools or AI features.
- **Deploy**: Easily deploy to Vercel, Netlify, or your own server.

---

## 📝 FAQ

**Q: What databases are supported?**  
A: SQLite via Turso and Drizzle ORM.

**Q: Is my data secure?**  
A: Yes, all secrets are managed via environment variables. No data is sent to third parties except Gemini for AI responses.

**Q: Can I use my own OpenAI or Gemini key?**  
A: Yes! Just set your API key in `.env.local`.

**Q: How do I contribute?**  
A: Fork the repo, create a branch, and submit a pull request!

---

## 🗺️ Roadmap

- [ ] Add support for more databases (Postgres, MySQL)
- [ ] User authentication and roles
- [ ] Query history and export
- [ ] More AI models and providers
- [ ] Improved error handling and logging

---

## 🙏 Acknowledgements

- [Next.js](https://nextjs.org/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Turso](https://turso.tech/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Heroicons](https://heroicons.com/)
- [react-markdown](https://github.com/remarkjs/react-markdown)
- [Gemini AI](https://ai.google.dev/)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to [open an issue](https://github.com/ashu-dwd/sql-agent-nextjs/issues) or submit a pull request.

---

## 📄 License

This project is [MIT](LICENSE) licensed.

---

## 👤 Author

- **ashu-dwd**  
  [GitHub](https://github.com/ashu-dwd)
