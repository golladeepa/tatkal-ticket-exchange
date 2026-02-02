# 🚆 Tatkal Ticket Exchange System
> A Peer-to-Peer (P2P) marketplace for secure, real-time Tatkal ticket transfers.

This platform bridges the gap between ticket holders and buyers, utilizing a state-machine workflow to ensure payment confirmation and secure document delivery.

---

## ✨ Key Features

* **🔍 Smart Search:** Instantly filter tickets by Origin, Destination, and Date.
* **📩 Booking Requests:** Direct interaction between buyers and sellers.
* **✅ Verified Handover:** Multi-step verification (Accept → Pay → Confirm → Upload).
* **📄 PDF Management:** Secure Multer-powered uploads and restricted buyer downloads.
* **💬 Real-Time Chat:** Private Socket.IO rooms triggered automatically upon request acceptance.
* **🗄️ Auto-DB Init:** SQLite database tables are generated automatically on the first run.

---

## 🛠 Tech Stack

| Layer | Technology | Usage |
| :--- | :--- | :--- |
| **Frontend** | **React** | Component-based UI & State management |
| **Routing** | **React Router** | Client-side navigation |
| **Backend** | **Node.js + Express** | RESTful API & File serving |
| **Real-time** | **Socket.IO** | Bi-directional event-based communication |
| **Database** | **SQLite** | Lightweight relational storage |
| **Files** | **Multer** | Handling PDF ticket uploads |

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone
https://github.com/golladeepa/tatkal-ticket-exchange.git
cd tatkal-ticket-exchange

2. Backend Setup
Bash

cd backend
npm install
node server.js

    Server URL: http://localhost:5000

    Important: Database tables are auto-created on the first launch.

3. Frontend Setup
Bash

# Open a new terminal
cd frontend
npm install
npm start

    App URL: http://localhost:3000

###🔄 System Workflow

    Listing: Seller posts ticket details.

    Request: Buyer finds the ticket and sends a booking request.

    Approval: Seller accepts the request, opening the Live Chat room.

    Payment: Buyer sends payment (external) and clicks "I Paid".

    Verification: Seller confirms receipt of funds.

    Delivery: Seller uploads the Ticket PDF; the download link is shared with the Buyer.

📂 Project Structure & Database
Database Schema (tatkal.sqlite)

    users: Authentication and profile data.

    tickets: Available ticket listings.

    bookings: Relationship between buyers, sellers, and status.

    messages: Persistent chat history for every bookingId.

File Storage

    Uploaded ticket PDFs are stored in backend/uploads/.

    Note: Files are accessible to buyers only after payment confirmation.

🛑 Important Notes

    Ports: Ensure ports 5000 (API) and 3000 (UI) are available.

    Persistence: Do not delete tatkal.sqlite unless you want to reset all data.

    Security: For production, ensure the uploads/ folder is added to .gitignore.


