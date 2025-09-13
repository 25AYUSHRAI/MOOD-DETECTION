import React, { useRef, useEffect, useState } from "react";
import * as faceapi from "face-api.js";
import "../style/index.css";
import "../components/facialexpression.css";
import axios from "axios";


export default function FacialExpression({setSongs}) {
  const videoRef = useRef(null);
  const [mood, setMood] = useState("Loading...");
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    async function loadModels() {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri(
          "/models/face-api.js-models-master/tiny_face_detector"
        );
        await faceapi.nets.faceExpressionNet.loadFromUri(
          "/models/face-api.js-models-master/face_expression"
        );
        startVideo();
        setModelsLoaded(true);
      } catch (err) {
        console.error("Error loading models:", err);
      }
    }

    function startVideo() {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch((err) => console.error("Error accessing webcam:", err));
    }

    loadModels();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const detectMood = () => {
    if (!modelsLoaded) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    const video = videoRef.current;
    if (!video) return;

    intervalRef.current = setInterval(async () => {
      const detections = await faceapi
        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (detections.length > 0) {
        const best = Object.entries(detections[0].expressions).reduce(
          (a, b) => (a[1] > b[1] ? a : b)
        )[0];
        setMood(best);

        // ✅ Send mood to backend (using GET with query param)
        axios
          .get(`http://localhost:3000/songs?mood=${best}`)
          .then((res) => {
            console.log(res.data); // backend response
            setSongs(res.data.songs);
          })
          .catch((err) => console.error("Error:", err));
      } else {
        setMood("No face detected");
        console.log("No face detected");
      }
    }, 2000);
  };

  return (
    <div className="mood-element">
      <video ref={videoRef} autoPlay muted className="user-video-feed" />
      <button
        onClick={detectMood}
        disabled={!modelsLoaded}
        className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 disabled:opacity-50"
      >
        Detect Mood
      </button>
    </div>
  );
}
