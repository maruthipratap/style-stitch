const cloudinary = require('cloudinary').v2;

const configureCloudinary = () => {
  if (process.env.USE_CLOUDINARY === 'true') {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    console.log('Cloudinary configured');
  }
};

/**
 * Upload a file buffer or path to Cloudinary
 * @param {Buffer|string} file - File buffer or local path
 * @param {string} folder - Cloudinary folder name
 * @returns {Promise<{url: string, publicId: string}>}
 */
const uploadToCloudinary = async (file, folder = 'stylestitch') => {
  if (process.env.USE_CLOUDINARY !== 'true') {
    throw new Error('Cloudinary is not configured. Set USE_CLOUDINARY=true in .env');
  }

  return new Promise((resolve, reject) => {
    const uploadOptions = {
      folder,
      resource_type: 'auto',
      quality: 'auto',
      fetch_format: 'auto',
    };

    // If file is a buffer, use upload_stream
    if (Buffer.isBuffer(file)) {
      const stream = cloudinary.uploader.upload_stream(uploadOptions, (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      });
      stream.end(file);
    } else {
      // File is a path string
      cloudinary.uploader.upload(file, uploadOptions, (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      });
    }
  });
};

/**
 * Delete a file from Cloudinary by public ID
 */
const deleteFromCloudinary = async (publicId) => {
  if (process.env.USE_CLOUDINARY !== 'true') return;
  await cloudinary.uploader.destroy(publicId);
};

module.exports = { configureCloudinary, uploadToCloudinary, deleteFromCloudinary };
