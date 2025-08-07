// CSV Export Utility Functions

export const downloadCsvFile = (blob: Blob, filename?: string) => {
  // Create a URL for the blob
  const url = window.URL.createObjectURL(blob);
  
  // Create a temporary link element
  const link = document.createElement('a');
  link.href = url;
  
  // Set filename with current date if not provided
  const currentDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
  link.download = filename || `harcamalar-${currentDate}.csv`;
  
  // Append to body, click, and remove
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up the URL
  window.URL.revokeObjectURL(url);
};

export const generateCsvFilename = (params?: any) => {
  const currentDate = new Date().toISOString().split('T')[0];
  
  if (params?.startDate && params?.endDate) {
    return `harcamalar-${params.startDate}-${params.endDate}.csv`;
  }
  
  if (params?.category) {
    return `harcamalar-${params.category}-${currentDate}.csv`;
  }
  
  return `harcamalar-${currentDate}.csv`;
};
