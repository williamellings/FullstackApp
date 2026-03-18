🎬 Movie Watchlist - Fullstack App
A simple fullstack application for managing a movie watchlist. 

🚀 Tech Stack
Backend: .NET 8 Web API with Entity Framework Core.

Database: SQL Server (LocalDB).

Frontend: HTML5, CSS3, and Vanilla JavaScript (DOM & Fetch API).

🛠 Architecture
The application follows the principle of Separation of Concerns:

Controllers: Handle incoming HTTP requests and delegate tasks to services.

Services: Contain the business logic (CRUD operations).

Models/Entities: Define the data structure and protect database entities.

Data: Manages the database context (DbContext).

📡 API Endpoints
GET /api/movies - Fetches all movies.

GET /api/movies/{id} - Fetches a specific movie by ID.

POST /api/movies - Adds a new movie to the list.

PUT /api/movies/{id} - Updates an existing movie (e.g., toggling the "watched" status).

DELETE /api/movies/{id} - Removes a movie from the list.

🔗 Frontend to Backend Connection
The frontend communicates with the API using JavaScript's built-in fetch() method:

User Interaction: The user interacts with the DOM (e.g., clicking the "Delete" button).

Async Request: An async function sends an HTTP request to the API.

Backend Processing: The API processes the request against the SQL database through a Service layer.

Dynamic Update: The JSON response is handled by JavaScript, which dynamically updates the DOM without requiring a page reload.
