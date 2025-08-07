// Import the new pdfmake implementation for better Turkish character support
import { downloadPdfReportWithPdfMake } from './pdfmake-export';
import { MonthlyPdfReportData } from '../types';

// Re-export the pdfmake implementation as the main PDF export function
export const downloadPdfReport = downloadPdfReportWithPdfMake;

// Keep the original jsPDF implementation as fallback if needed
// (commented out for now, but can be restored if needed)
/*
import jsPDF from 'jspdf';

// Original jsPDF implementation with limited Turkish character support
export const generateMonthlyPdfReportJsPDF = (reportData: MonthlyPdfReportData): jsPDF => {
  // ... original jsPDF implementation
};
*/

export const generatePdfFilename = (year: number, month: number) => {
  return `harcama-raporu-${year}-${month.toString().padStart(2, '0')}.pdf`;
};
