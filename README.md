# 📚 Smart Library Management System

<p align="center">
  <img src="https://img.shields.io/badge/Language-C-blue?style=for-the-badge&logo=c&logoColor=white" />
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/University-MIT%20VISHWAPRAYAG-purple?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Complete-success?style=for-the-badge" />
</p>

<p align="center">
  <i>A modern, fully responsive web interface for a C-based Library Management System</i>
</p>

---

## 📖 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Dataset](#-dataset)
- [Installation & Setup](#-installation--setup)
- [Project Structure](#-project-structure)
- [Screenshots](#-screenshots)
- [Core C Concepts Used](#-core-c-concepts-used)
- [Website Sections](#-website-sections)
- [Team Members](#-team-members)
- [Acknowledgments](#-acknowledgments)

---

## 🎯 Project Overview

**Smart Library Management System** is a comprehensive C programming project developed as part of the curriculum at **MIT VISHWAPRAYAG University**. This project demonstrates the implementation of a real-world library management application using core C programming concepts, featuring a modern, aesthetic, and fully responsive web interface for presentation and demonstration purposes.

The system manages **300+ books** across **52 genres** and **60+ students** across **6 departments**, providing complete CRUD operations, intelligent search capabilities, and real-time availability tracking.

---

## ✨ Features

### 🔍 Book Search System
- **Real-time search** across book names, authors, and genres
- **Category filter buttons** for quick genre filtering
- **Grid/List view toggle** for flexible display
- **Instant results** without page reloads
- **300+ book records** with complete metadata

### 📋 Record Management
- **Student Records Table** with pagination (10 per page)
  - Roll Number, Name, Department, Year, Books Issued
  - Status badges (Active / Near Limit / Max Limit)
  - Search by name, roll number, or department

- **Book Records Table** with pagination (10 per page)
  - Book ID, Name, Author, Genre, Availability
  - Color-coded availability status
  - Search by name, author, ID, or genre

### 📊 Statistics Dashboard
- **Animated counters** for key metrics
  - Total Students: 60
  - Total Books: 300
  - Issued Books: Dynamic count
  - Available Books: Dynamic count
- **Genre Distribution** bar chart (Top 10 genres)
- **Circular progress indicators**

### 🔄 Working Flow Visualization
- **6-step timeline** showing the complete library process:
  1. Enter Roll Number
  2. Verify Student
  3. Select Book
  4. Issue/Return Operation
  5. Update Records
  6. Save Data

### 🎨 Premium UI/UX
- **Glassmorphism design** with backdrop blur effects
- **Blue-purple gradient theme** throughout
- **Smooth scroll animations** and hover effects
- **Responsive design** for mobile, tablet, and desktop
- **Loading animation** with custom book loader
- **Dark theme** aesthetic background

---

## 🛠 Tech Stack

### Backend (C Program)
| Concept | Implementation |
|---------|---------------|
| **Arrays** | Data storage for books and students |
| **Structures** | Custom data types for complex records |
| **File Handling** | Persistent data storage (read/write) |
| **Record Management** | CRUD operations with validation |

### Frontend (Web Interface)
| Technology | Usage |
|-----------|-------|
| **HTML5** | Semantic page structure |
| **CSS3** | Glassmorphism, gradients, animations |
| **JavaScript** | Dynamic data rendering, search, filters |
| **Font Awesome** | Icons throughout the interface |
| **Google Fonts** | Inter & Space Grotesk typography |

---

## 📊 Dataset

### Books (300 Records)
```
Book ID: B0001 - B0300
Attributes: book_id, book_name, author, genre, availability
Genres: 52 unique categories
Status: Available / Issued
```

### Students (60 Records)
```
Roll Number: [DEPT][001-060]
Attributes: roll_number, student_name, department, year, books_issued
Departments: Computer Science, IT, Electronics, Mechanical, Civil, Electrical
Years: 1st Year, 2nd Year, 3rd Year, 4th Year
```

---

## 🚀 Installation & Setup

### Method 1: Direct Browser (No Server Required)
1. Download all project files
2. Place them in the same directory
3. Open `index.html` in any modern browser
4. The website works entirely client-side!

### Method 2: GitHub Pages Deployment
1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to **Settings** → **Pages**
4. Select source branch (main/master)
5. Your site will be live at:
   ```
   https://yourusername.github.io/repository-name/
   ```

### Method 3: Local Server (Optional)
```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```
Then open `http://localhost:8000` in your browser.

---

## 📁 Project Structure

```
smart-library-management/
│
├── index.html              # Main HTML file (all sections)
├── style.css               # Premium CSS with animations
├── script.js               # JavaScript functionality & dataset
├── dataset.json            # Structured dataset (300 books, 60 students)
├── README.md               # This file
│
└── c-program/              # C Source Code (if applicable)
    ├── main.c              # Main program entry
    ├── books.c             # Book management functions
    ├── students.c            # Student management functions
    ├── file_handler.c        # File I/O operations
    └── headers/
        ├── library.h         # Header file with structures
        └── constants.h       # Constants and macros
```

---

## 📸 Screenshots

> *Note: Screenshots would be added here after deployment*

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen landing with animated background |
| **About** | C concepts explanation with glassmorphism cards |
| **Features** | 8 animated feature cards with icons |
| **Search** | Real-time book search with filters |
| **Records** | Tabbed tables with pagination |
| **Statistics** | Animated counters and genre charts |
| **Workflow** | 6-step process timeline |
| **Team** | Developer profile cards |

---

## 💻 Core C Concepts Used

### 1. Arrays
```c
// Book array storage
struct Book books[MAX_BOOKS];
struct Student students[MAX_STUDENTS];
```

### 2. Structures
```c
// Book structure
struct Book {
    char book_id[10];
    char book_name[100];
    char author[50];
    char genre[30];
    char availability[15];
};

// Student structure
struct Student {
    char roll_number[15];
    char student_name[50];
    char department[30];
    char year[15];
    int books_issued;
};
```

### 3. File Handling
```c
// Save data to file
FILE *fp = fopen("library.dat", "wb");
fwrite(books, sizeof(struct Book), book_count, fp);
fclose(fp);

// Read data from file
FILE *fp = fopen("library.dat", "rb");
fread(books, sizeof(struct Book), book_count, fp);
fclose(fp);
```

### 4. Record Management Functions
- `addBook()` — Add new book record
- `issueBook()` — Issue book to student
- `returnBook()` — Process book return
- `searchBook()` — Search by name/author/genre
- `displayStudents()` — Show all student records
- `updateRecords()` — Save changes to file

---

## 🌐 Website Sections

| Section | File | Features |
|---------|------|----------|
| **Hero** | `index.html` | Animated background, stats counters, CTA buttons |
| **About** | `index.html` | C concepts cards, feature checklist |
| **Features** | `index.html` | 8 glassmorphism cards with hover effects |
| **Search** | `index.html` + `script.js` | Real-time search, filters, view toggle |
| **Records** | `index.html` + `script.js` | Tabbed tables, pagination, search |
| **Statistics** | `index.html` + `script.js` | Animated counters, genre bars |
| **Workflow** | `index.html` | Timeline with 6 steps |
| **Team** | `index.html` | Profile cards with social links |
| **Footer** | `index.html` | University info, social icons |

---

## 👥 Team Members

<table>
  <tr>
    <td align="center">
      <b>Sanjana Damecha</b><br>
      <sub>Developer</sub><br>
      <sub>MIT VISHWAPRAYAG University</sub><br>
      <sub>Computer Science Department</sub>
    </td>
    <td align="center">
      <b>Jeevak Khade</b><br>
      <sub>Developer</sub><br>
      <sub>MIT VISHWAPRAYAG University</sub><br>
      <sub>Computer Science Department</sub>
    </td>
  </tr>
</table>

---

## 🎓 University Information

**MIT VISHWAPRAYAG University**
- Department: Computer Science
- Project: Library Management System
- Language: C Programming
- Year: 2024

---

## 📄 License

This project is created for educational purposes as part of the curriculum at MIT VISHWAPRAYAG University.

---

## 🙏 Acknowledgments

- **MIT VISHWAPRAYAG University** for providing the learning platform
- Faculty members for guidance and support
- Open-source libraries: Font Awesome, Google Fonts

---

<p align="center">
  <b>Built with 💙 by Sanjana Damecha & Jeevak Khade</b><br>
  <sub>MIT VISHWAPRAYAG University | Department of Computer Science</sub>
</p>
