# Student Task Management System

A simple, responsive web application that helps students organise their academic tasks. It was built for the **UCS 745 Cloud and DevOps Lab Assignment (Q1)** to demonstrate Git and GitHub workflows, including branching, merging and resolving a genuine merge conflict.

## Features

- Add a new task with an optional due date
- Edit an existing task inline
- Delete a task
- Mark a task as completed (or back to pending)
- Separate lists for pending and completed tasks, with live counters
- Input validation (empty, too long and duplicate tasks are rejected)
- Tasks are saved in the browser using `localStorage`, so they remain after a page refresh
- Clean, responsive design that works on desktop and mobile

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- JavaScript (ES6, no frameworks)
- Git and GitHub for version control

## Folder Structure

```
student-task-manager/
├── index.html    # Page structure
├── style.css     # Styling and responsive layout
├── script.js     # Application logic and localStorage
├── README.md     # Project documentation
└── .gitignore    # Files Git should ignore
```

## How to Run Locally

No installation is needed.

1. Download or clone the repository:
   ```bash
   git clone https://github.com/<your-username>/student-task-manager.git
   cd student-task-manager
   ```
2. Open `index.html` in any modern browser (Chrome, Safari, Firefox or Edge). On macOS:
   ```bash
   open index.html
   ```
3. Optional: serve it with Python's built-in web server and visit http://localhost:8000
   ```bash
   python3 -m http.server 8000
   ```

## Git Workflow Summary

- `main` holds the stable project.
- `feature-ui` and `feature-task` were both created from the same initial commit on `main`.
- Both branches changed the same heading line in `index.html`, which caused a merge conflict when the second branch was merged.
- The conflict was resolved manually and committed as a merge commit.

## Author

- Name: Ritvik
- Course: UCS 745 Cloud and DevOps, Thapar Institute of Engineering and Technology
