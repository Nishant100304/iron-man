import { useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { GoogleGenerativeAI } from "@google/generative-ai";

export const useJarvis = () => {
  const [response, setResponse] = useState("");
  const { transcript, resetTranscript, listening } = useSpeechRecognition();
  const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_KEY);

  const processCommand = async () => {
    if (!transcript) return;
    
    const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: "You are JARVIS. Respond in 15 words or less. Be sarcastic but loyal. Use 'Sir'."
    });

    const result = await model.generateContent(transcript);
    const text = result.response.text();
    setResponse(text);
    
    // Voice Synthesis (The Voice of Jarvis)
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1; // Slightly faster for that robotic efficiency
    window.speechSynthesis.speak(utterance);
    resetTranscript();
  };

  return { transcript, response, listening, processCommand, startListening: SpeechRecognition.startListening };
};