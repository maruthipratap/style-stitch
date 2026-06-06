/**
 * AI Service Adapter for Virtual Try-On
 * Supports: Replicate, HuggingFace, Together.ai, and Mock mode
 *
 * Each provider receives a selfie image URL and a garment image URL,
 * then returns a generated try-on result image (and optionally video).
 */

// ─── Prompt Templates ───────────────────────────────────────────
const TRYON_PROMPT_TEMPLATES = {
  image: (garmentType, fabricType, pose) =>
    `Virtual try-on: Place the ${garmentType} garment on the person in the selfie photo. ` +
    `The garment fabric is ${fabricType}. Maintain the person's ${pose} pose, body proportions, ` +
    `and skin tone. Match lighting conditions from the selfie. Ensure realistic fabric draping, ` +
    `wrinkles, and shadows. High quality, photorealistic result.`,

  video: (garmentType, fabricType) =>
    `Generate a short 3-second video of a person wearing the ${garmentType} (${fabricType} fabric). ` +
    `Show natural fabric movement, realistic physics, and body-matched proportions. ` +
    `Smooth camera pan from front to side view.`,

  stylist: (personalityType, preferences) =>
    `You are an expert AI fashion stylist. The user's style personality is "${personalityType}". ` +
    `Their preferences: ${JSON.stringify(preferences)}. ` +
    `Provide personalized outfit recommendations, styling tips, and fashion advice. ` +
    `Be friendly, knowledgeable, and specific with product suggestions.`,
};

// ─── Mock Provider (Development) ────────────────────────────────
const mockTryOn = async (selfieUrl, garmentImageUrl, options = {}) => {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return {
    success: true,
    resultImageUrl: selfieUrl, // In mock mode, return the selfie as result
    resultVideoUrl: '',
    prompt: TRYON_PROMPT_TEMPLATES.image(
      options.garmentType || 'top',
      options.fabricType || 'cotton',
      options.pose || 'front'
    ),
    processingTimeMs: 2000,
    provider: 'mock',
  };
};

const mockChat = async (message, context = {}) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const responses = [
    `Great choice! Based on your ${context.personalityType || 'unique'} style, I'd recommend pairing that with some high-waisted jeans and white sneakers for a casual chic look. 🎨`,
    `I love your taste! That piece would look amazing with a structured blazer. For your body type, I'd suggest going with the regular fit for maximum comfort and style. ✨`,
    `Interesting pick! Let me suggest a complete outfit: combine this with earth-toned accessories and minimalist jewelry. The teal-jade color palette would complement your wardrobe perfectly. 💫`,
    `That's a versatile piece! You could dress it up with heels and statement earrings for dinner, or keep it casual with sandals and a crossbody bag. Both looks would suit your style profile! 🌟`,
  ];

  return {
    success: true,
    response: responses[Math.floor(Math.random() * responses.length)],
    provider: 'mock',
  };
};

// ─── Replicate Provider ─────────────────────────────────────────
const replicateTryOn = async (selfieUrl, garmentImageUrl, options = {}) => {
  // This would use the Replicate API with models like IDM-VTON or similar
  // Example: replicate.run("cuuupid/idm-vton:...")
  const prompt = TRYON_PROMPT_TEMPLATES.image(
    options.garmentType || 'top',
    options.fabricType || 'cotton',
    options.pose || 'front'
  );

  try {
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.REPLICATE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: 'c871bb9b046607b680449ecbae55fd8c6f4e3f65',
        input: {
          human_img: selfieUrl,
          garm_img: garmentImageUrl,
          garment_des: prompt,
        },
      }),
    });

    const data = await response.json();

    return {
      success: true,
      resultImageUrl: data.output || '',
      resultVideoUrl: '',
      prompt,
      processingTimeMs: 0,
      provider: 'replicate',
      predictionId: data.id,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      provider: 'replicate',
    };
  }
};

// ─── HuggingFace Provider ───────────────────────────────────────
const huggingfaceTryOn = async (selfieUrl, garmentImageUrl, options = {}) => {
  const prompt = TRYON_PROMPT_TEMPLATES.image(
    options.garmentType || 'top',
    options.fabricType || 'cotton',
    options.pose || 'front'
  );

  try {
    const response = await fetch(
      'https://api-inference.huggingface.co/models/yisol/IDM-VTON',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: {
            image: selfieUrl,
            garment: garmentImageUrl,
            prompt,
          },
        }),
      }
    );

    const data = await response.json();

    return {
      success: true,
      resultImageUrl: data.output || '',
      resultVideoUrl: '',
      prompt,
      processingTimeMs: 0,
      provider: 'huggingface',
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      provider: 'huggingface',
    };
  }
};

// ─── Together.ai Provider ───────────────────────────────────────
const togetherTryOn = async (selfieUrl, garmentImageUrl, options = {}) => {
  const prompt = TRYON_PROMPT_TEMPLATES.image(
    options.garmentType || 'top',
    options.fabricType || 'cotton',
    options.pose || 'front'
  );

  try {
    const response = await fetch('https://api.together.xyz/v1/images/generations', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.TOGETHER_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'black-forest-labs/FLUX.1-schnell',
        prompt: `${prompt}\nReference person: ${selfieUrl}\nGarment: ${garmentImageUrl}`,
        n: 1,
        width: 768,
        height: 1024,
      }),
    });

    const data = await response.json();

    return {
      success: true,
      resultImageUrl: data.data?.[0]?.url || '',
      resultVideoUrl: '',
      prompt,
      processingTimeMs: 0,
      provider: 'together',
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      provider: 'together',
    };
  }
};

// ─── Provider Router ────────────────────────────────────────────
const providers = {
  mock: { tryOn: mockTryOn, chat: mockChat },
  replicate: { tryOn: replicateTryOn, chat: mockChat },
  huggingface: { tryOn: huggingfaceTryOn, chat: mockChat },
  together: { tryOn: togetherTryOn, chat: mockChat },
};

/**
 * Run virtual try-on through the configured AI provider
 */
const runTryOn = async (selfieUrl, garmentImageUrl, options = {}) => {
  const providerName = process.env.AI_PROVIDER || 'mock';
  const provider = providers[providerName];

  if (!provider) {
    throw new Error(`Unknown AI provider: ${providerName}`);
  }

  const startTime = Date.now();
  const result = await provider.tryOn(selfieUrl, garmentImageUrl, options);
  result.processingTimeMs = Date.now() - startTime;

  return result;
};

/**
 * Run AI stylist chat
 */
const runChat = async (message, context = {}) => {
  const providerName = process.env.AI_PROVIDER || 'mock';
  const provider = providers[providerName];

  if (!provider) {
    throw new Error(`Unknown AI provider: ${providerName}`);
  }

  return await provider.chat(message, context);
};

module.exports = { runTryOn, runChat, TRYON_PROMPT_TEMPLATES };
