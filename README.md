AI-Driven Website Summariser

A web application that allows users to enter any public URL and get a concise AI-generated summary of the page content. Built with React (frontend), Node.js + Express (backend), and Hugging Face’s BART model for summarization.


Example usage:

Enter a URL (for example: https://en.wikipedia.org/wiki/Lion
)

Click Summarise

The summary appears below the input field

Features

Enter any public URL and get an AI-generated summary

Handles long texts by automatically chunking content

Frontend displays a loading animation while summarizing

Responsive, clean UI with animations and color accents

Error handling for invalid URLs or failed summaries

Tech Stack

Frontend: React, HTML, CSS
Backend: Node.js, Express
AI Model: Hugging Face facebook/bart-large-cnn (via Inference API)
Others: Axios, Cheerio (for HTML parsing), dotenv, CORS

Setup Instructions

Clone the repository

git clone <your-repo-link>
cd AI-WEBSITE-SUMMARISER

Setup Backend

cd backend
npm install

Create a .env file inside the backend folder with the following:

HUGGING_API_KEY=hf_XXXXXXXXXXXXXXXXXXXX
PORT=5002

You need a Hugging Face account to generate the API key:
https://huggingface.co/settings/tokens

Start the backend server:

node src/server.js

The backend will run on:
http://localhost:5002

Setup Frontend

cd frontend
npm install
npm start

The frontend will run on:
http://localhost:3000

Make sure the backend server is running before using the frontend.

How AI Is Used

The backend fetches HTML content of the given URL using Axios

The HTML is parsed using Cheerio to extract meaningful text from article, main, or body tags

Long text is split into chunks of 1000 characters to avoid API limits

Each chunk is sent to Hugging Face’s BART model (facebook/bart-large-cnn)

Individual summaries are combined and returned to the frontend

Limitations

Websites that rely heavily on JavaScript rendering (such as Pinterest or Twitter) may return empty or incomplete summaries

If a page has very little textual content, the generated summary may be short

Hugging Face API usage depends on rate limits and quota

Project Structure

frontend
├─ src
│ ├─ App.js
│ ├─ App.css
│ ├─ index.js
│ ├─ index.css
│ ├─ services
│ │ └─ api.js
│ ├─ components
│ │ ├─ Loader.js
│ │ ├─ SummaryResult.js
│ │ └─ UrlInput.js

backend
├─ src
│ ├─ controllers
│ │ └─ summaryController.js
│ ├─ services
│ │ ├─ aiService.js
│ │ ├─ fetchPage.js
│ │ └─ parseHtml.js
│ ├─ utils
│ │ └─ textLimiter.js
│ ├─ routes
│ │ └─ summaryRoutes.js
│ ├─ server.js
│ └─ app.js

Usage

Open the frontend at http://localhost:3000

Enter a public URL in the input field

Click the Summarise button

Wait for the AI-generated summary to appear

Read or copy the summary