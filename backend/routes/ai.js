import express from 'express';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Mock AI responses for career guidance
const mockAIResponses = {
  greeting: [
    "Hello! I'm your career assistant. How can I help you with your career journey today?",
    "Hi there! I'm here to help you with career guidance, entrance exams, and skill development. What would you like to know?",
    "Welcome! I can assist you with career paths, educational requirements, and professional development. How can I help?"
  ],
  career: [
    "Based on your interests, I'd recommend exploring careers in technology, healthcare, or business. What specific field interests you most?",
    "There are many exciting career paths available! Could you tell me about your academic background and interests so I can provide better guidance?",
    "Career planning is important! Consider your strengths, interests, and market demand. What subjects do you enjoy most?"
  ],
  engineering: [
    "Engineering offers diverse opportunities! Popular branches include Computer Science, Mechanical, Electrical, and Civil Engineering. Each has unique career prospects.",
    "For engineering, focus on strong math and science foundations. Consider entrance exams like JEE Main/Advanced for top colleges.",
    "Engineering careers span from software development to infrastructure design. What type of problems do you enjoy solving?"
  ],
  medical: [
    "Medical careers are rewarding but demanding. NEET is the primary entrance exam for MBBS. Alternative paths include nursing, pharmacy, and allied health sciences.",
    "Healthcare offers diverse roles: doctors, nurses, physiotherapists, medical technologists. Each requires specific qualifications and skills.",
    "Medical field requires dedication and continuous learning. Consider your interest in biology, chemistry, and helping others."
  ],
  skills: [
    "Essential skills for today's job market include: communication, problem-solving, digital literacy, adaptability, and teamwork.",
    "Technical skills vary by field, but soft skills like leadership, creativity, and emotional intelligence are universally valuable.",
    "Focus on both hard skills (technical expertise) and soft skills (interpersonal abilities). Continuous learning is key to career growth."
  ],
  exams: [
    "Major entrance exams include: JEE (Engineering), NEET (Medical), CAT (Management), CLAT (Law), and various government job exams.",
    "Preparation strategy: understand syllabus, create study schedule, practice mock tests, and stay updated with exam patterns.",
    "Each exam has specific requirements and preparation strategies. Which exam are you interested in?"
  ]
};

function getAIResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return getRandomResponse(mockAIResponses.greeting);
  }
  
  if (lowerMessage.includes('engineering') || lowerMessage.includes('engineer')) {
    return getRandomResponse(mockAIResponses.engineering);
  }
  
  if (lowerMessage.includes('medical') || lowerMessage.includes('doctor') || lowerMessage.includes('mbbs')) {
    return getRandomResponse(mockAIResponses.medical);
  }
  
  if (lowerMessage.includes('skill') || lowerMessage.includes('ability')) {
    return getRandomResponse(mockAIResponses.skills);
  }
  
  if (lowerMessage.includes('exam') || lowerMessage.includes('test') || lowerMessage.includes('jee') || lowerMessage.includes('neet')) {
    return getRandomResponse(mockAIResponses.exams);
  }
  
  if (lowerMessage.includes('career') || lowerMessage.includes('job') || lowerMessage.includes('profession')) {
    return getRandomResponse(mockAIResponses.career);
  }
  
  // Default response
  return "I understand you're looking for career guidance. Could you be more specific about what you'd like to know? I can help with career paths, entrance exams, skill development, and educational requirements.";
}

function getRandomResponse(responses) {
  return responses[Math.floor(Math.random() * responses.length)];
}

// POST /api/ai/chat - AI Chat endpoint
router.post('/chat', auth, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const aiResponse = getAIResponse(message);
    
    res.json({
      message: aiResponse,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ message: 'AI service temporarily unavailable' });
  }
});

export default router;