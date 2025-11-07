import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BodyMap from "./BodyMap";
import SymptomForm from "./SymptomForm";
import { FaArrowLeft } from "react-icons/fa";
import axios from "axios";

const SymptomChecker = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedBodyPart, setSelectedBodyPart] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [predictedDisease, setPredictedDisease] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleBodyPartSelect = (bodyPart) => {
    setSelectedBodyPart(bodyPart);
    setStep(2);
  };

  const handleAddSymptom = (symptom) => {
    setSymptoms([...symptoms, symptom]);
    setStep(3);
  };

  // const handleSubmit = async () => {
  //   if (symptoms.length === 0) return;
  //   setLoading(true);

  //   try {
  //     // Replace with your backend endpoint
  //     const response = await axios.post("http://localhost:8000/api/symptoms", {
  //       symptoms,
  //     });

  //     if (response.data.success) {
  //       // Assuming backend returns predicted_disease in response
  //       setPredictedDisease(
  //         response.data.predicted_disease || "Prediction complete"
  //       );
  //     } else {
  //       setPredictedDisease("Unable to predict disease");
  //     }
  //   } catch (error) {
  //     console.error("Error submitting symptoms:", error);
  //     setPredictedDisease("Unable to predict disease");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async () => {
  if (symptoms.length === 0) return;
  setLoading(true);

  try {
    // Send symptoms to analyze endpoint
    const response = await axios.post("http://localhost:8000/api/analyze", {
      symptoms,
    });

    if (response.data.success) {
      setPredictedDisease(response.data.predicted_disease);
    } else {
      setPredictedDisease("Unable to predict disease");
    }
  } catch (error) {
    console.error("Error submitting symptoms:", error);
    setPredictedDisease("Unable to predict disease");
  } finally {
    setLoading(false);
  }
};


  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Symptom Checker</h1>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div
              className={`flex-1 h-2 ${
                step >= 1 ? "bg-green-600" : "bg-gray-300"
              }`}
            ></div>
            <div
              className={`flex-1 h-2 ${
                step >= 2 ? "bg-green-600" : "bg-gray-300"
              }`}
            ></div>
            <div
              className={`flex-1 h-2 ${
                step >= 3 ? "bg-green-600" : "bg-gray-300"
              }`}
            ></div>
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span
              className={
                step >= 1 ? "text-green-600 font-medium" : "text-gray-500"
              }
            >
              Select Body Part
            </span>
            <span
              className={
                step >= 2 ? "text-green-600 font-medium" : "text-gray-500"
              }
            >
              Describe Symptoms
            </span>
            <span
              className={
                step >= 3 ? "text-green-600 font-medium" : "text-gray-500"
              }
            >
              Review & Predict
            </span>
          </div>
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">
              Where are you experiencing symptoms?
            </h2>
            <p className="text-gray-600 mb-6">
              Click on the body map to select the area where you're experiencing
              symptoms.
            </p>
            <BodyMap onSelectBodyPart={handleBodyPartSelect} />
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && selectedBodyPart && (
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">
              Describe your symptoms in the {selectedBodyPart}
            </h2>
            <SymptomForm
              bodyPart={selectedBodyPart}
              onAddSymptom={handleAddSymptom}
            />
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Review Your Symptoms</h2>

            {symptoms.length > 0 ? (
              <div className="mb-6">
                {symptoms.map((symptom, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-200 py-4 last:border-b-0"
                  >
                    <h3 className="font-medium text-lg">{symptom.name}</h3>
                    <p className="text-gray-600">
                      Body part: {symptom.bodyPart}
                    </p>
                    <p className="text-gray-600">
                      Severity: {symptom.severity}/10
                    </p>
                    <p className="text-gray-600">
                      Duration: {symptom.duration}
                    </p>
                    <p className="text-gray-600">
                      Description: {symptom.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 mb-4">No symptoms added yet.</p>
            )}

            <div className="flex justify-between mb-4">
              <button
                onClick={() => setStep(1)}
                className="text-green-600 hover:text-green-800 font-medium"
              >
                + Add Another Symptom
              </button>

              <button
                onClick={handleSubmit}
                disabled={symptoms.length === 0 || loading}
                className={`bg-green-600 text-white py-2 px-6 rounded-lg ${
                  symptoms.length === 0 || loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-green-700"
                }`}
              >
                {loading ? "Predicting..." : "Predict Disease"}
              </button>
            </div>

            {predictedDisease && (
              <div className="mt-4 p-4 bg-green-100 rounded">
                <strong>Predicted Disease:</strong> {predictedDisease}
              </div>
            )}
          </div>
        )}

        {/* Back Button */}
        <div className="flex justify-between mt-6">
          {step > 1 && (
            <button
              onClick={handleBack}
              className="flex items-center text-gray-600 hover:text-gray-800"
            >
              <FaArrowLeft className="mr-1" /> Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;
