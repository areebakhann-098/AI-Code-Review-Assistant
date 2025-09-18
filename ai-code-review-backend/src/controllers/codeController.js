import { formatCode } from '../utils/format.js';
import Feedback from '../models/Feedback.js';
import { reviewCode } from '../services/reviewService.js';

export const handleReview = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ message: 'Code is required.' });
    }

    console.log("📩 Code received:", code);

    const feedback = await reviewCode(code);
    console.log("🤖 DeepSeek feedback:", feedback);

    res.json({ content: feedback });
  } catch (error) {
    console.error('❌ Review Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Error reviewing code.' });
  }
};

export const handleFormat = async (req, res) => {
  const { code } = req.body;

  if (!code || !code.trim()) {
    return res.status(400).json({ message: 'Code is required to format.' });
  }

  try {
    const formatted = await formatCode(code); 
    res.json({ formatted });
  } catch (error) {
    console.error('❌ Format Error:', error.message);
    res.status(400).json({
      message: 'Invalid JavaScript code. Cannot format.',
      error: error.message
    });
  }
};

export const handleFeedback = async (req, res) => {
  const { code, feedback, suggestion } = req.body;

  try {
    if (!suggestion || !feedback || !code) {
      return res.status(400).json({ message: 'Code, suggestion, and feedback are required.' });
    }

    const newFeedback = new Feedback({ code, suggestion, feedback });
    await newFeedback.save();

    res.json({ message: 'Feedback saved to MongoDB.' });
  } catch (error) {
    console.error('❌ Feedback Save Error:', error.name, error.message);

    if (error.name === 'ValidationError') {
      for (let field in error.errors) {
        console.error(`Field: ${field} ➜ ${error.errors[field].message}`);
      }
    }

    res.status(500).json({ message: 'Error saving feedback.', error: error.message });
  }
};
