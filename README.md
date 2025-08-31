Family Golf - Call Request & Admin Portal
A full-stack web application designed to streamline customer inquiries for a golf business. This project features a user-facing booking form and a secure, session-based admin panel for managing submissions.

Tech Stack:
Backend: Node.js, Express.js

Frontend: HTML, CSS, JavaScript (EJS for templating)

Database: MySQL

Authentication: express-session

Getting Started
Follow these instructions to get a local copy of the project up and running on your machine.

Prerequisites
You will need to have the following software installed on your computer:

Node.js (which includes npm)

[suspicious link removed]

Installation
Clone the repository

git clone [https://github.com/DeepakPatel004/golf-booking-webapp.git](https://github.com/DeepakPatel004/golf-booking-webapp.git)
cd golf-booking-app

Install NPM packages

npm install

Set up the database

Log in to your MySQL server.

Run the setup script to create the database and tables:

mysql -u your_username -p < database_setup.sql

Configure Environment Variables

Make a copy of the example environment file and name it .env:

cp .env.example .env

Open the new .env file and add your MySQL password and a unique session secret.

Run the application

nodemon index.js

The application will be running on http://localhost:8080. The admin panel is at http://localhost:8080/admin/login with the default credentials admin / password123.




---
### ## Final Step: Push Your Changes
Now that you've created these new files, you need to add them to your GitHub repository.
1.  Open your terminal in the project folder.
2.  Run the following commands:
    ```bash
    git add database_setup.sql .env.example README.md
    git commit -m "Add database setup and installation instructions"
    git push origin main
