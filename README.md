# Realtime Chat Application

A full-stack real-time chat application leveraging WebSockets for efficient, low-latency communication. Built as a group project to support dynamic chat rooms, live messaging, and room-specific environments.

## 🚀 Features

* **Real-time Messaging**: Instant message delivery using WebSockets.
* **Dynamic Room Selection**: Users can join specific chat rooms by entering a Room ID.
* **Room-specific Chats**: Messages are broadcasted only to users within the same room.
* **Message Metadata**: Each message displays the sender's username and a timestamp.
* **Modern UI**: Clean and intuitive chat interface built with React.

## 🛠️ Tech Stack

**Frontend:**
* React.js (Bootstrapped with Vite)
* Socket.io-client
* CSS (for styling)[cite: 1]

**Backend:**
* Node.js[cite: 1]
* Express.js[cite: 1]
* Socket.io[cite: 1]

## ⚙️ How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine[cite: 1].

### 1. Start the Backend Server
Open a terminal and navigate to the `backend` directory[cite: 1].

```bash
cd backend

# Install dependencies
npm install

# Start the server
node server.js
