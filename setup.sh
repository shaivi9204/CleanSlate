#!/bin/bash

# Check if virtualenv is installed
if ! command -v virtualenv &> /dev/null; then
    echo "virtualenv is not installed. Installing..."
    pip install virtualenv
fi

# Create Python virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    virtualenv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install backend dependencies
echo "Installing backend dependencies..."
pip install -r requirements.txt

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd Frontend
npm install
cd ..

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    echo "GROQ_API_KEY=your_groq_api_key_here" > .env
    echo "SECRET_KEY=please_change_this_to_a_random_secret_key" >> .env
    echo "Please update the .env file with your GROQ API key and a secure SECRET_KEY"
fi

echo "Setup complete! You can now run the application with:"
echo "- Backend: 'uvicorn app:app --reload'"
echo "- Frontend: 'cd Frontend && npm run dev'"
echo "- Or both: 'npm run dev' (if you have installed concurrently)" 