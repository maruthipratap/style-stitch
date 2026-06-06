const ChatSession = require('../models/ChatSession');
const { runChat } = require('../utils/aiService');

/**
 * @desc    Send message to AI stylist
 * @route   POST /api/chat
 * @access  Private
 */
const sendMessage = async (req, res, next) => {
  try {
    const { message, sessionId } = req.body;
    const userId = req.user._id;

    let session;

    if (sessionId) {
      session = await ChatSession.findOne({ _id: sessionId, userId });
    }

    // Create new session if not found
    if (!session) {
      session = await ChatSession.create({
        userId,
        title: message.substring(0, 50),
        messages: [],
        context: {
          personalityType: req.user.personalityProfile?.styleType || '',
          preferences: {
            favoriteColors: req.user.personalityProfile?.favoriteColors || [],
            preferredFit: req.user.personalityProfile?.preferredFit || '',
          },
        },
      });
    }

    // Add user message
    session.messages.push({ role: 'user', content: message });

    // Get AI response
    const aiResult = await runChat(message, session.context);

    // Add assistant response
    session.messages.push({
      role: 'assistant',
      content: aiResult.response,
    });

    await session.save();

    res.status(200).json({
      success: true,
      data: {
        sessionId: session._id,
        message: aiResult.response,
        provider: aiResult.provider,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's chat sessions
 * @route   GET /api/chat/sessions
 * @access  Private
 */
const getSessions = async (req, res, next) => {
  try {
    const sessions = await ChatSession.find({ userId: req.user._id, isActive: true })
      .sort('-updatedAt')
      .select('title messages updatedAt')
      .limit(20);

    // Return sessions with last message preview
    const sessionsWithPreview = sessions.map((s) => ({
      _id: s._id,
      title: s.title,
      lastMessage: s.messages.length > 0 ? s.messages[s.messages.length - 1].content : '',
      messageCount: s.messages.length,
      updatedAt: s.updatedAt,
    }));

    res.status(200).json({ success: true, data: sessionsWithPreview });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single chat session with all messages
 * @route   GET /api/chat/sessions/:id
 * @access  Private
 */
const getSession = async (req, res, next) => {
  try {
    const session = await ChatSession.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!session) {
      return res.status(404).json({ success: false, message: 'Chat session not found' });
    }

    res.status(200).json({ success: true, data: session });
  } catch (error) {
    next(error);
  }
};

module.exports = { sendMessage, getSessions, getSession };
