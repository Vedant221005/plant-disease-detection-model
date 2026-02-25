"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    e.target.value = "";

    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleClearFile = () => {
    setFile(null);
    setPreview(null);
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 flex items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-6">

        {/* Upload Card */}
        <Card className="shadow-xl">
          <CardContent className="p-6 space-y-4">
            <h1 className="text-2xl font-bold text-center">
              🌿 Plant Disease Detection
            </h1>

            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  type="file"
                  onChange={handleFileChange}
                  className="cursor-pointer"
                  style={{color: file ? "transparent" : "inherit"}}
                />
              </div>

              {/* Selected File Display */}
              {file && (
                <div className="flex-1 relative bg-gray-100 border border-gray-300 rounded-md p-3">
                  <p className="text-sm text-gray-900 font-medium truncate pr-6">
                    {file.name}
                  </p>
                  <button
                    onClick={handleClearFile}
                    className="absolute top-2 right-2 text-gray-500 hover:text-red-500 transition-colors"
                    title="Clear file"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            {/* Image Preview */}
            {preview && (
              <Card className="shadow-md">
                <CardContent className="p-4">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-md"
                  />
                </CardContent>
              </Card>
            )}

            <Button
              className="w-full bg-green-600 hover:bg-green-700 cursor-pointer"
              onClick={handleUpload}
              disabled={!file}
            >
              {loading ? "Analyzing..." : "Predict Disease"}
            </Button>
          </CardContent>
        </Card>

        {/* Result Card */}
        {result && (
          <Card className="shadow-xl">
            <CardContent className="p-6 text-center space-y-4">

              <h2 className="text-xl font-semibold">
                🌱 Plant: {result.plant}
              </h2>

              <h3 className="text-lg">
                🦠 Disease:{" "}
                <span className={result.disease === "Healthy" ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                  {result.disease}
                </span>
              </h3>

              <Badge className="text-base px-4 py-1">
                Confidence: {result.confidence}%
              </Badge>

              <Progress
                value={result.confidence}
                className="h-3"
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
