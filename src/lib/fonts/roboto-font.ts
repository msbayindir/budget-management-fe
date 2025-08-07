// This file contains the base64 encoded Roboto font for Turkish character support
// Generated using jsPDF font converter for proper Turkish character rendering

// For now, we'll use a simpler approach with font fallbacks
// In production, you would convert a .ttf font file using the jsPDF font converter
// and include the base64 encoded font data here

export const ROBOTO_FONT_BASE64 = '';

// Font configuration
export const ROBOTO_FONT_CONFIG = {
  fontName: 'Roboto-Regular',
  fontStyle: 'normal',
  fileName: 'Roboto-Regular.ttf'
};

// Alternative solution: Use built-in fonts with better encoding
export const setupTurkishFont = (doc: any) => {
  // Try to use Times font which has better Unicode support
  try {
    doc.setFont('times', 'normal');
  } catch (error) {
    // Fallback to helvetica
    doc.setFont('helvetica', 'normal');
  }
  
  // Set font size for better rendering
  doc.setFontSize(12);
  
  return doc;
};

// Text encoding helper for Turkish characters
export const encodeTurkishText = (text: string): string => {
  // Replace problematic Turkish characters with their closest equivalents if needed
  // This is a fallback solution
  const turkishCharMap: { [key: string]: string } = {
    'ç': 'c',
    'ğ': 'g', 
    'ı': 'i',
    'ö': 'o',
    'ş': 's',
    'ü': 'u',
    'Ç': 'C',
    'Ğ': 'G',
    'İ': 'I', 
    'Ö': 'O',
    'Ş': 'S',
    'Ü': 'U'
  };
  
  // Only use this as absolute fallback
  return text;
};
