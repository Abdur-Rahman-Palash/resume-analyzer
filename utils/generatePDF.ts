import jsPDF from 'jspdf';

export const generatePDF = (analysis: {skills: string[], experience: string[], education: string[], summary?: string}) => {
  const doc = new jsPDF();
  let y = 10;

  doc.setFontSize(16);
  doc.text('Resume Analysis', 10, y);
  y += 20;

  if (analysis.summary) {
    doc.setFontSize(14);
    doc.text('Summary:', 10, y);
    y += 10;
    doc.setFontSize(12);
    const summaryLines = doc.splitTextToSize(analysis.summary, 180);
    summaryLines.forEach((line: string) => {
      doc.text(line, 10, y);
      y += 10;
    });
    y += 10;
  }

  doc.setFontSize(14);
  doc.text('Skills:', 10, y);
  y += 10;
  doc.setFontSize(12);
  analysis.skills.forEach((skill) => {
    doc.text(`- ${skill}`, 10, y);
    y += 10;
  });
  y += 10;

  doc.setFontSize(14);
  doc.text('Experience:', 10, y);
  y += 10;
  doc.setFontSize(12);
  analysis.experience.forEach((exp) => {
    const lines = doc.splitTextToSize(exp, 180);
    lines.forEach((line: string) => {
      doc.text(line, 10, y);
      y += 10;
    });
  });
  y += 10;

  doc.setFontSize(14);
  doc.text('Education:', 10, y);
  y += 10;
  doc.setFontSize(12);
  analysis.education.forEach((edu) => {
    const lines = doc.splitTextToSize(edu, 180);
    lines.forEach((line: string) => {
      doc.text(line, 10, y);
      y += 10;
    });
  });

  doc.save('resume-analysis.pdf');
};