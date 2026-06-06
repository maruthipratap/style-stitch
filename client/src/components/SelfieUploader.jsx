import React, { useState, useRef, useEffect } from 'react';
import { HiCamera, HiUpload, HiCheckCircle, HiRefresh, HiSparkles } from 'react-icons/hi';
import { toast } from 'react-hot-toast';

const SelfieUploader = ({ onUploadSuccess, currentSelfieUrl }) => {
  const [mode, setMode] = useState('upload'); // 'upload' or 'camera'
  const [stream, setStream] = useState(null);
  const [imagePreview, setImagePreview] = useState(currentSelfieUrl || null);
  const [capturedFile, setCapturedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Stop camera when component unmounts or mode changes
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    setMode('camera');
    setImagePreview(null);
    setCapturedFile(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 480, height: 600, facingMode: 'user' },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setMode('upload');
      toast.error('Could not access camera. Please upload an image instead.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    // Match canvas dimensions to video feed
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw the current video frame onto the canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert canvas to base64 for preview
    const dataUrl = canvas.toDataURL('image/jpeg');
    setImagePreview(dataUrl);

    // Convert to file blob for uploading
    canvas.toBlob((blob) => {
      const file = new File([blob], `selfie-${Date.now()}.jpg`, { type: 'image/jpeg' });
      setCapturedFile(file);
    }, 'image/jpeg');

    stopCamera();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File is too large. Max size is 5MB.');
      return;
    }

    setCapturedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please drop an image file.');
      return;
    }

    setCapturedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!capturedFile) {
      toast.error('Please select or capture a photo first.');
      return;
    }

    setIsUploading(true);
    try {
      await onUploadSuccess(capturedFile);
      toast.success('Selfie updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload selfie.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-brand-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 p-6 shadow-xl space-y-6">
      {/* Modes Toggle */}
      <div className="flex bg-gray-100 dark:bg-gray-800/80 p-1 rounded-2xl gap-1">
        <button
          onClick={() => {
            stopCamera();
            setMode('upload');
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            mode === 'upload'
              ? 'bg-white dark:bg-brand-surface-dark text-brand-primary shadow-md'
              : 'text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          <HiUpload className="w-4 h-4" />
          Upload File
        </button>
        <button
          onClick={startCamera}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            mode === 'camera'
              ? 'bg-white dark:bg-brand-surface-dark text-brand-primary shadow-md'
              : 'text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          <HiCamera className="w-4 h-4" />
          Use Camera
        </button>
      </div>

      {/* Main Preview/Interact Area */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-dashed border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-brand-bg-dark flex flex-col items-center justify-center">
        {mode === 'upload' && !imagePreview && (
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-gray-100/50 dark:hover:bg-gray-800/20 transition-colors"
          >
            <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary mb-4 animate-float">
              <HiUpload className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-gray-900 dark:text-white">Drag & drop your photo</h4>
            <p className="text-xs text-brand-text-secondary mt-1 max-w-[200px] leading-relaxed">
              Supports JPEG, PNG up to 5MB. For best results, use a well-lit front-facing portrait.
            </p>
            <span className="text-xs text-brand-primary font-bold mt-4 underline decoration-2">
              Browse Files
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        )}

        {mode === 'camera' && !imagePreview && (
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover scale-x-[-1]"
            />
            {/* Visual alignment frame (oval overlay) */}
            <div className="absolute inset-0 border-[24px] border-black/40 flex items-center justify-center">
              <div className="w-3/4 h-3/4 rounded-[50%] border-2 border-dashed border-white/60 shadow-[0_0_0_9999px_rgba(0,0,0,0.2)] flex items-center justify-center">
                <span className="text-[10px] text-white bg-black/60 px-2 py-0.5 rounded-full font-bold">
                  Align Face Here
                </span>
              </div>
            </div>
            {/* Capture button */}
            <button
              onClick={capturePhoto}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white border-4 border-brand-primary flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-transform"
              title="Capture Photo"
            >
              <div className="w-8 h-8 rounded-full bg-brand-primary" />
            </button>
          </div>
        )}

        {imagePreview && (
          <div className="relative w-full h-full">
            <img
              src={imagePreview}
              alt="Selfie Preview"
              className="w-full h-full object-cover"
            />
            {/* Reset preview button */}
            <button
              onClick={() => {
                setImagePreview(null);
                setCapturedFile(null);
                if (mode === 'camera') {
                  startCamera();
                }
              }}
              className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 text-white backdrop-blur-xs hover:bg-black/80 transition-colors"
              title="Retake / Change Photo"
            >
              <HiRefresh className="w-5 h-5" />
            </button>
            <div className="absolute top-4 left-4 bg-green-500 text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md flex items-center gap-1 shadow-md">
              <HiCheckCircle className="w-3.5 h-3.5" />
              Photo Selected
            </div>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {/* Actions */}
      {capturedFile && (
        <button
          onClick={handleSubmit}
          disabled={isUploading}
          className="w-full btn-primary flex items-center justify-center gap-2 rounded-xl py-3 shadow-md"
        >
          {isUploading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Saving Portrait...</span>
            </>
          ) : (
            <>
              <HiSparkles className="w-5 h-5 text-white" />
              <span>Confirm & Set Portrait</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default SelfieUploader;
