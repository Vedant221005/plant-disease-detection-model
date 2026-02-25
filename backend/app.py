from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import torch.nn as nn
import torch.nn.functional as F
from torchvision import transforms, models
from PIL import Image
import io

app = Flask(__name__)
CORS(app)

# -----------------------
# Device
# -----------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# -----------------------
# Class Names
# -----------------------
CLASSES = [
    'Apple Scab Leaf', 'Apple leaf', 'Apple rust leaf',
    'Bell_pepper leaf', 'Bell_pepper leaf spot',
    'Blueberry leaf', 'Cherry leaf',
    'Corn Gray leaf spot', 'Corn leaf blight', 'Corn rust leaf',
    'Peach leaf',
    'Potato leaf early blight', 'Potato leaf late blight',
    'Raspberry leaf', 'Soyabean leaf',
    'Squash Powdery mildew leaf', 'Strawberry leaf',
    'Tomato Early blight leaf', 'Tomato Septoria leaf spot',
    'Tomato leaf', 'Tomato leaf bacterial spot',
    'Tomato leaf late blight', 'Tomato leaf mosaic virus',
    'Tomato leaf yellow virus', 'Tomato mold leaf',
    'grape leaf', 'grape leaf black rot'
]

# -----------------------
# Load Model (MATCH TRAINING)
# -----------------------
model = models.resnet18(weights=None)

num_features = model.fc.in_features

model.fc = nn.Sequential(
    nn.Linear(num_features, 512),
    nn.ReLU(),
    nn.Dropout(0.5),
    nn.Linear(512, len(CLASSES))
)

model.load_state_dict(torch.load("plant_disease_model.pth", map_location=device))
model = model.to(device)
model.eval()

# -----------------------
# Transform
# -----------------------
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225])
])

# -----------------------
# Prediction Route
# -----------------------
@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"})

    file = request.files["file"]
    image = Image.open(io.BytesIO(file.read())).convert("RGB")
    image = transform(image).unsqueeze(0).to(device)

    with torch.no_grad():
        outputs = model(image)
        probabilities = F.softmax(outputs, dim=1)
        confidence, predicted = torch.max(probabilities, 1)

    predicted_class = CLASSES[predicted.item()]
    confidence_score = round(confidence.item() * 100, 2)

    # Split Plant & Disease
    parts = predicted_class.split()

    plant_name = parts[0].capitalize()

    if len(parts) == 2 and parts[1].lower() == "leaf":
        disease_name = "Healthy"
    else:
        disease_name = " ".join(parts[1:]).replace("leaf", "").strip().title()

    return jsonify({
        "plant": plant_name,
        "disease": disease_name,
        "confidence": confidence_score
    })

# -----------------------
# Run
# -----------------------
if __name__ == "__main__":
    app.run(debug=True)
