QuickTasks

A lightweight, intuitive to-do list built with React. QuickTasks lets you manage your daily tasks with minimal setup and maximum clarity.

Overview
QuickTasks provides a simple interface to capture, track and complete your tasks. It focuses on speed and ease of use so you can get back to what matters most.

Key Features
Add new tasks in a single click

Mark tasks as complete or undo completion

Remove tasks you no longer need

State persistence across sessions via localStorage

Responsive design for desktop and mobile

Installation
Clone the repository

bash
Copy
Edit
git clone git@github.com:gszaro/quicktasks.git
cd quicktasks
Install dependencies

bash
Copy
Edit
npm install
Start the development server

bash
Copy
Edit
npm start
Open your browser to http://localhost:3000

Usage
Add a Task
Type your task into the input field and press Enter or click the “Add” button.

Toggle Completion
Click the checkbox next to any task to mark it as done or undo it.

Delete a Task
Click the delete icon to remove a task permanently.

All changes are saved automatically. Reloading or closing your browser will not erase your list.

Project Structure
arduino
Copy
Edit
src/
├─ components/    Reusable UI elements
├─ styles/        CSS and module styles
├─ App.js         Main application logic
└─ index.js       Entry point