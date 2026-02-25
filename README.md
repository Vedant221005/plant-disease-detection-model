# Plant Disease Detection Model

A machine learning-based web application that detects plant diseases from leaf images using deep learning (ResNet18).

## Features

- **Disease Detection**: Identify 26 different plant diseases from leaf images
- **Real-time Classification**: Quick inference using PyTorch ResNet18
- **Web Interface**: User-friendly frontend built with Next.js
- **REST API**: Flask backend API for disease prediction

## Project Structure

```
plant-disease-detection-model/
├── backend/
│   ├── app.py              # Flask API server
│   └── plant_disease_model.pth  # Trained model weights
├── frontend/
│   ├── app/                # Next.js app directory
│   ├── components/         # React components
│   ├── lib/               # Utility functions
│   └── package.json       # Node dependencies
└── README.md
```

## Supported Plant Diseases

The model can detect 26 different plant diseases across these plant types:
- Apple (Scab, Rust)
- Bell Pepper
- Blueberry
- Cherry
- Corn (Gray Leaf Spot, Leaf Blight, Rust)
- Peach
- Potato (Early Blight, Late Blight)
- Raspberry
- Soybean
- Squash (Powdery Mildew)
- Strawberry
- Tomato (Early Blight, Septoria Leaf Spot, Bacterial Spot, Late Blight, Mosaic Virus, Yellow Virus, Mold)
- Grape (Black Rot)

## Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

The API will run on `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### POST `/predict`
Predict plant disease from an image

**Request:**
- Form data with `image` file

**Response:**
```json
{
  "class": "disease_name",
  "confidence": 0.95
}
```

## Model Details

- **Architecture**: ResNet18 (pre-trained backbone)
- **Classes**: 26 plant diseases
- **Framework**: PyTorch
- **Input Size**: 224x224 pixels
- **Format**: RGB Images

## Technologies Used

### Backend
- Flask
- PyTorch
- torchvision
- Pillow
- CORS enabled for frontend communication

### Frontend
- Next.js
- React
- Tailwind CSS
- Axios for API calls

## License

This project is open source and available for personal and educational use.

## Author

Vedant Rane
