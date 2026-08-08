const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
]);

const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".heic", ".heif"];
const maxFileSizeBytes = 12 * 1024 * 1024;

function hasAllowedExtension(name) {
  const lowerName = name.toLowerCase();
  return allowedExtensions.some((extension) => lowerName.endsWith(extension));
}

function formatMegabytes(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function validateLessonImage(file) {
  if (!file) {
    return {
      ok: false,
      error: "Choose a lesson photo before continuing.",
    };
  }

  if (!(file instanceof File)) {
    return {
      ok: false,
      error: "That selection is not a valid file.",
    };
  }

  const mimeType = file.type.toLowerCase();
  const extensionOk = hasAllowedExtension(file.name);

  if (!allowedMimeTypes.has(mimeType) && !extensionOk) {
    return {
      ok: false,
      error: "Please choose a JPG, PNG, WebP, GIF, HEIC, or HEIF image.",
    };
  }

  if (file.size > maxFileSizeBytes) {
    return {
      ok: false,
      error: `Image is too large. Please keep it under ${formatMegabytes(maxFileSizeBytes)}.`,
    };
  }

  return {
    ok: true,
    error: null,
  };
}

function getImageSelectionError(file, source = "gallery") {
  if (file) {
    return "Choose a lesson photo before continuing.";
  }

  if (source === "camera") {
    return "The camera or file picker did not return an image. Check permission, then try again or choose a photo from your gallery.";
  }

  return "Choose a lesson photo before continuing.";
}

module.exports = {
  allowedMimeTypes,
  maxFileSizeBytes,
  validateLessonImage,
  getImageSelectionError,
};
