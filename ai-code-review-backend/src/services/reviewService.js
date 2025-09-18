// services/reviewService.js
import { callDeepSeekAPI } from './deepseekClient.js';
import { generateReviewPrompt } from '../templates/reviewPrompt.js';

export const reviewCode = async (code) => {
  const prompt = generateReviewPrompt(code);
  console.log("📝 Prompt sent to DeepSeek:", prompt);

  const response = await callDeepSeekAPI(prompt);
  console.log("✅ DeepSeek raw response:", response);

  return response;
};

