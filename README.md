# Aradhya's Portfolio Website

A premium, production-ready portfolio website built with HTML, CSS, JavaScript, PHP, and MySQL.

---

## 📁 File Structure

```
portfolio/
├── index.html       ← Main page
├── style.css        ← All styles
├── script.js        ← Frontend JavaScript
├── db.php           ← Contact form backend
├── config.php       ← Database configuration
└── schema.sql       ← MySQL database schema
```

---



---

## 🔒 Security Features

- PDO prepared statements (SQL injection prevention)
- `htmlspecialchars()` input sanitization (XSS prevention)
- `filter_var()` email validation
- Session-based rate limiting (5 messages/hour/IP)
- Input length limits enforced server-side
- HTTP method restriction (POST only)

---

## 🛠 Tech Stack

| Layer     | Technology        |
|-----------|-------------------|
| Frontend  | HTML5, CSS3, Vanilla JS |
| Backend   | PHP 8.x           |
| Database  | MySQL 8.x (PDO)   |
| Fonts     | Syne + DM Sans (Google Fonts) |
| Icons     | Font Awesome 6    |

---

## ✉️ Contact Form Flow

```
User fills form
    ↓
JS validates (client-side)
    ↓
POST to db.php
    ↓
PHP validates + sanitizes
    ↓
Rate limit check
    ↓
PDO INSERT into contact_messages
    ↓
JSON response → UI feedback
```

---

Built with ❤️ in Kathmandu, Nepal.
