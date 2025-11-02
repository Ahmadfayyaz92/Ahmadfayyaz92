# Consultation Request Form

This is a simple web application that provides a form for users to request a free consultation. The form collects the user's name, project country, project description, and contact information, and sends it to a specified email address.

## Setup

1.  **Clone the repository:**
    ```
    git clone <repository-url>
    ```
2.  **Install dependencies:**
    ```
    npm install
    ```
3.  **Create a `.env` file:**
    Create a `.env` file in the root of the project and add the following line, replacing `YOUR_YAHOO_APP_PASSWORD` with your actual Yahoo app password:
    ```
    YAHOO_APP_PASSWORD=YOUR_YAHOO_APP_PASSWORD
    ```
    **Note:** For security reasons, it's highly recommended to use a [Yahoo app password](https://help.yahoo.com/kb/SLN15241.html) instead of your regular account password.

## Usage

1.  **Start the server:**
    ```
    npm start
    ```
2.  **Open the application in your browser:**
    Navigate to `http://localhost:3000` in your web browser.

3.  **Fill out the form and submit it.**
    The form data will be sent to the email address specified in `server.js`.
