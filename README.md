# Nicotine Tracker & Quit Support Assistant (Patented)

A comprehensive web application that helps users track their nicotine consumption, manage cravings, and quit smoking with the help of an AI-powered support chatbot.

## Features

- **User Authentication**: Secure registration and login with JWT
- **Craving Tracking**: Log cravings and track whether you resisted them
- **Progress Visualization**: Visual representations of your journey
- **Statistics**: Track your success rate and identify patterns
- **AI Chatbot**: Get personalized support and motivation from an AI assistant

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 14+
- npm or yarn

### Setup

1. Clone this repository:
```bash
git clone <repository-url>
cd nicotine-tracker
```

2. Run the setup script to install dependencies:
```bash
# Make the script executable
chmod +x setup.sh

# Run the setup script
./setup.sh
```

3. Update the `.env` file with your credentials:
```
GROQ_API_KEY=your_groq_api_key_here
SECRET_KEY=your_secure_secret_key_for_jwt
```

### Running the Application

#### Running Backend & Frontend Together
```bash
npm run dev
```

#### Running Backend Only
```bash
uvicorn app:app --reload
```

#### Running Frontend Only
```bash
cd Frontend
npm run dev
```

The backend will be available at http://localhost:8000, and the frontend will be at http://localhost:5173.

## API Documentation

Once the backend is running, you can access:
- API documentation: http://localhost:8000/docs
- ReDoc documentation: http://localhost:8000/redoc

## Project Structure

```
.
├── api/                # API routes
├── models/             # Database models
├── services/           # Business logic
├── Frontend/           # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── services/   # API services
│   │   └── ...
├── app.py              # Main FastAPI application
├── database.py         # Database configuration
└── requirements.txt    # Python dependencies
```

## Troubleshooting

### Common Issues

1. **API Connection Failed**: Make sure the backend is running on http://localhost:8000 and CORS is properly configured
2. **Authentication Issues**: Check that your JWT token is being properly stored in localStorage
3. **Database Errors**: Make sure your database is properly initialized with `init_db()` function

### Database Reset

If you need to reset the database:
```bash
rm nicotine_tracker.db
uvicorn app:app --reload  # This will recreate the database on startup
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.
