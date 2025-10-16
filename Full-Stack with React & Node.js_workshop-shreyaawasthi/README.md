# QuickNotes Assignment (React + Node.js Notes App)

## Overview
QuickNotes is a simple and modern full-stack web app where users can **add, view, and delete notes**.  
It connects a **React frontend** with a **Node.js + Express backend** using REST APIs.  
The app has a beautiful gradient background, rounded UI cards, smooth animations, and full loading/error handling.

This mini project was built as part of a hands-on exercise to understand how frontend and backend communicate together.


## Features

- Add new notes instantly  
- View all saved notes dynamically  
- Delete notes smoothly  
- Modern gradient background  
- Rounded UI cards with shadows  
- Hover and animation effects  
- Responsive and mobile-friendly  
- Complete error + loading + saving states  
- Axios-based API sync with backend  


## Technologies Used

### Frontend:
- **React.js (Vite)** – for building UI components
- **Axios** – for communicating with the backend
- **CSS** – for styling 

### Backend:
- **Node.js**
- **Express.js**
- **CORS & body-parser**
- **In-memory data storage** (for demo purpose)

## Setup Instructions

### Step 1: Clone the project
git clone <your-repo-url>
cd quicknotes

### Step 2: Open Teerminal 1, Start the backend server
cd backend
npm install
node server.js

**Backend will run at:**
http://localhost:5000

### Step 3: Open Teerminal 2, Start the frontend
cd frontend
npm install
npm run dev

**Frontend will run at:**
http://localhost:5173

## How to Verify the App
### Step 1: Open the frontend

Go to http://localhost:5173

You’ll see the QuickNotes UI with a text input and an “Add” button.

### Step 2: Add a new note

Type a note and click Add
It will appear instantly below the input box.

### Step 3: Check notes in backend

Open another browser tab and go to:

http://localhost:5000/api/notes


You’ll see all notes in JSON format.
Example:

[
  { "id": 1, "text": "This is my first note" }
]

Or else you can check it using curl in Terminal 3 (just like I did)-
curl http://localhost:5000/api/notes

You should see something like (my added note example)-
[{"id":"mgsxjqb38lv1q","text":"Hello, this is Shreya"}]

### Step 4: Delete a note

Click Delete beside any note.
It will be removed both from the frontend and the backend.

## Understanding the Flow

1. User adds a note → React calls backend API (POST /api/notes)

2. Backend saves it → Express stores it temporarily in memory

3. Frontend updates UI → useState updates note list dynamically

4. User views all notes → React fetches notes using (GET /api/notes)

5. User deletes note → React calls (DELETE /api/notes/:id)

API Endpoints
Method	  Endpoint	     Description
GET	     /api/notes	     Fetch all notes
POST	/api/notes	     Add a new note
DELETE	/api/notes/:id	 Delete a note by ID

## Error + Loading Handling

- Loading State: shows “Loading notes...” while fetching data

- Saving State: shows “Saving…” while adding a new note

- Error Handling: displays messages like “Failed to load notes.” or “Failed to delete note.”

- Empty State: shows “No notes yet, Add your first one above!”

# Core Concept Questions

### How does React communicate with Node.js in your project?

React sends HTTP requests to the Node.js backend using **Axios**.  
Each request (like **GET**, **POST**, or **DELETE**) triggers a specific API endpoint.  
Node.js processes the request, performs the operation (save, fetch, delete), and sends a response back to React.  
This forms a **request-response cycle**:

- React (client) → sends API request  
- Node.js (server) → processes & sends response  
- React → updates UI accordingly  


### What is the difference between REST APIs and WebSockets?

- **REST API:** request-response based, one-time communication per call (used here).  
- **WebSocket:** continuous two-way connection for real-time data (e.g., chat apps).  

Use **REST APIs** when you only need data on-demand (like CRUD).  
Use **WebSockets** when updates must happen instantly without refreshing (like live notifications).


### Describe the role of the event loop in Node.js.

Node.js uses an **event loop** to handle multiple operations asynchronously in a single thread.  
It doesn’t block other tasks while waiting for one to finish.  
When an API call or I/O task happens, it is sent to the event queue, and the event loop checks and executes callbacks when ready.  
That’s why Node.js is **non-blocking and highly efficient** for I/O-heavy tasks.


### How did you handle async calls or state updates in React?

- Used **`useState`** to manage notes, text input, and loading/error/saving states.  
- Used **`useEffect`** to fetch all notes when the app first loads.  
- Used **`async/await`** with Axios for cleaner API calls.  

These hooks help React re-render UI automatically whenever the state changes.


### What could be improved to make this app production-ready?

- **Database Integration:** connect to MongoDB or PostgreSQL for data persistence  
- **Authentication:** add login/signup with JWT  
- **Error Logging:** use proper error tracking tools  
- **Validation:** validate inputs before saving  
- **Hosting:** deploy frontend (Netlify/Vercel) and backend (Render/Heroku)  
- **Testing:** write unit and integration tests  


## Summary

This mini project demonstrates a clear understanding of:

- React-to-Node.js communication  
- REST API design  
- Async handling and hooks in React  
- Event loop concepts in Node.js  
- Error and state management  
- UI styling and interactivity  


**Author:** Shreya Awasthi  
**Project:** QuickNotes – React + Node.js Notes App  
**Date:** 16 October 2025
