import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { TDocumentDefinitions, Content } from 'pdfmake/interfaces';
import { MonthlyPdfReportData } from '../types';

// Set up pdfMake fonts (includes Turkish character support)
if (typeof window !== 'undefined') {
  try {
    // Try different font setup approaches
    if (pdfFonts && (pdfFonts as any).pdfMake && (pdfFonts as any).pdfMake.vfs) {
      (pdfMake as any).vfs = (pdfFonts as any).pdfMake.vfs;
    } else if (pdfFonts) {
      (pdfMake as any).vfs = pdfFonts;
    }
  } catch (error) {
    console.warn('Could not set up pdfMake fonts:', error);
  }
}

export const generateMonthlyPdfReportWithPdfMake = (reportData: MonthlyPdfReportData): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    try {
      // Helper functions
      const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('tr-TR', {
          style: 'currency',
          currency: 'TRY',
        }).format(amount);
      };
      
      const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('tr-TR');
      };

      // Document content
      const content: Content[] = [
        // Header
        {
          text: 'AYLIK HARCAMA RAPORU',
          style: 'header',
          alignment: 'center',
          margin: [0, 0, 0, 20]
        },
        
        // Report Info
        {
          columns: [
            {
              width: '50%',
              text: [
                { text: 'Rapor Tarihi: ', bold: true },
                formatDate(reportData.reportInfo.generatedAt)
              ]
            },
            {
              width: '50%',
              text: [
                { text: 'Dönem: ', bold: true },
                `${reportData.reportInfo.period.monthName} ${reportData.reportInfo.period.year}`
              ]
            }
          ],
          margin: [0, 0, 0, 10]
        },
        
        {
          text: [
            { text: 'Kullanıcı: ', bold: true },
            reportData.reportInfo.user.name
          ],
          margin: [0, 0, 0, 20]
        },

        // Summary Section
        {
          text: 'ÖZET',
          style: 'subheader',
          margin: [0, 0, 0, 10]
        },
        
        {
          table: {
            widths: ['50%', '50%'],
            body: [
              [
                { text: 'Toplam Harcama', bold: true, fillColor: '#f5f5f5' },
                { text: formatCurrency(reportData.summary.totalAmount), bold: true, fillColor: '#f5f5f5' }
              ],
              [
                'Toplam İşlem',
                reportData.summary.totalTransactions.toString()
              ],
              [
                'Ortalama İşlem',
                formatCurrency(reportData.summary.averageTransaction)
              ],
              [
                'En Yüksek Harcama',
                formatCurrency(reportData.summary.highestTransaction)
              ],
              [
                'En Düşük Harcama',
                formatCurrency(reportData.summary.lowestTransaction)
              ]
            ]
          },
          margin: [0, 0, 0, 20]
        },

        // Category Breakdown
        {
          text: 'KATEGORİ DAĞILIMI',
          style: 'subheader',
          margin: [0, 0, 0, 10]
        },
        
        {
          table: {
            headerRows: 1,
            widths: ['40%', '20%', '15%', '25%'],
            body: [
              [
                { text: 'Kategori', bold: true, fillColor: '#e0e0e0' },
                { text: 'Tutar', bold: true, fillColor: '#e0e0e0' },
                { text: 'Adet', bold: true, fillColor: '#e0e0e0' },
                { text: 'Oran', bold: true, fillColor: '#e0e0e0' }
              ],
              ...reportData.categoryBreakdown.map((category, index) => [
                category.category,
                formatCurrency(category.total),
                category.count.toString(),
                `%${category.percentage.toFixed(1)}`,
              ])
            ]
          },
          margin: [0, 0, 0, 20]
        },

        // Top Expenses
        {
          text: 'EN YÜKSEK HARCAMALAR',
          style: 'subheader',
          margin: [0, 0, 0, 10]
        },
        
        {
          table: {
            headerRows: 1,
            widths: ['20%', '25%', '35%', '20%'],
            body: [
              [
                { text: 'Tarih', bold: true, fillColor: '#e0e0e0' },
                { text: 'Kategori', bold: true, fillColor: '#e0e0e0' },
                { text: 'Açıklama', bold: true, fillColor: '#e0e0e0' },
                { text: 'Tutar', bold: true, fillColor: '#e0e0e0' }
              ],
              ...reportData.topExpenses.slice(0, 10).map(expense => [
                formatDate(expense.date),
                expense.category,
                expense.description.length > 30 
                  ? expense.description.substring(0, 30) + '...' 
                  : expense.description,
                formatCurrency(expense.amount)
              ])
            ]
          },
          margin: [0, 0, 0, 20]
        },

        // Insights
        {
          text: 'ANALİZ VE ÖNERİLER',
          style: 'subheader',
          margin: [0, 0, 0, 10]
        },
        
        {
          table: {
            widths: ['100%'],
            body: [
              [
                {
                  stack: [
                    { text: `En Çok Harcama Yapılan Kategori: ${reportData.insights.mostExpensiveCategory}`, margin: [0, 0, 0, 5] },
                    { text: `En Sık Kullanılan Kategori: ${reportData.insights.mostFrequentCategory}`, margin: [0, 0, 0, 5] },
                    { text: `Günlük Ortalama Harcama: ${formatCurrency(reportData.insights.averageDailySpending)}`, margin: [0, 0, 0, 5] },
                    { text: `Harcama Trendi: ${reportData.insights.spendingTrend === 'stable' ? 'Stabil' : reportData.insights.spendingTrend}` }
                  ],
                  fillColor: '#f9f9f9'
                }
              ]
            ]
          }
        }
      ];

      // Document definition
      const docDefinition: TDocumentDefinitions = {
        content,
        styles: {
          header: {
            fontSize: 18,
            bold: true,
            color: '#2563eb'
          },
          subheader: {
            fontSize: 14,
            bold: true,
            color: '#374151'
          }
        },
        defaultStyle: {
          fontSize: 10,
          font: 'Roboto'
        },
        footer: (currentPage, pageCount) => {
          return {
            columns: [
              {
                text: `Oluşturulma: ${formatDate(reportData.reportInfo.generatedAt)}`,
                alignment: 'left',
                fontSize: 8,
                margin: [40, 0]
              },
              {
                text: `Sayfa ${currentPage} / ${pageCount}`,
                alignment: 'right',
                fontSize: 8,
                margin: [0, 0, 40, 0]
              }
            ]
          };
        }
      };

      // Generate PDF
      const pdfDocGenerator = pdfMake.createPdf(docDefinition);
      
      pdfDocGenerator.getBlob((blob) => {
        resolve(blob);
      });
      
    } catch (error) {
      reject(error);
    }
  });
};

export const downloadPdfReportWithPdfMake = async (reportData: MonthlyPdfReportData, filename?: string) => {
  try {
    const blob = await generateMonthlyPdfReportWithPdfMake(reportData);
    const defaultFilename = `harcama-raporu-${reportData.reportInfo.period.year}-${reportData.reportInfo.period.month.toString().padStart(2, '0')}.pdf`;
    
    // Create download link
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || defaultFilename;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('PDF generation error:', error);
    throw error;
  }
};
