import React, { useState } from 'react';
import { FileText, Search, Download } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

// Helper to convert GDrive links
function getDirectDriveLink(url: string) {
  const match = url.match(/\/d\/(.+?)\//);
  if (match && match[1]) {
    return `https://drive.google.com/uc?export=view&id=${match[1]}`;
  }
  return url;
}

// 🔸 Reusable Card Component
const CertificateCard = ({ eventName, theme = "blue" }) => {
  const [selectedYear, setSelectedYear] = useState('2025');
  const [rollNo, setRollNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSearch = async () => {
    if (!rollNo.trim()) return;
    
    setLoading(true);
    setMessage('');
    setIsError(false);

    try {
      const formattedEventName = eventName.replaceAll(' ', '_');
      const docId = `${formattedEventName}_${selectedYear}`;
      
      const docSnap = await getDoc(doc(db, 'certificates', docId));
      if (!docSnap.exists()) {
        throw new Error('No certificates found for this event and year.');
      }

      const data = docSnap.data();
      const students = data.students || {};
      const templateUrl = data.templateUrl;

      if (!students[rollNo]) {
        throw new Error('Roll Number not found in the approved list.');
      }

      const studentName = students[rollNo];
      setMessage('Generating your certificate...');

      // Fetch Template via internal Vercel API proxy
      const directLink = getDirectDriveLink(templateUrl);
      const proxyUrl = `/api/proxy?url=${encodeURIComponent(directLink)}`;
      
      const res = await fetch(proxyUrl);
      if (!res.ok) throw new Error('Failed to fetch the certificate template via proxy.');
      const arrayBuffer = await res.arrayBuffer();

      let pdfDoc;
      try {
        pdfDoc = await PDFDocument.load(arrayBuffer);
      } catch (e) {
        // If not PDF, assume Image (JPG/PNG)
        pdfDoc = await PDFDocument.create();
        let image;
        try {
          image = await pdfDoc.embedPng(arrayBuffer);
        } catch (e2) {
          image = await pdfDoc.embedJpg(arrayBuffer);
        }
        const page = pdfDoc.addPage([image.width, image.height]);
        page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
      }

      // Embed font and draw text
      const font = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const { width, height } = firstPage.getSize();
      
      // Dynamic font size: 6.5% of certificate height
      let fontSize = height * 0.065; 
      let textWidth = font.widthOfTextAtSize(studentName, fontSize);
      
      // Scale down if name is too long (max 75% of width)
      const maxWidth = width * 0.75;
      if (textWidth > maxWidth) {
        fontSize = maxWidth / (textWidth / fontSize);
        textWidth = font.widthOfTextAtSize(studentName, fontSize);
      }
      
      // Center horizontally, position vertically to sit on the decorative line
      // Since height * 0.52 placed the text exactly on "This certificate is presented to",
      // moving it down by 10% of the height should place it exactly on the line.
      const textX = width / 2 - textWidth / 2;
      const textY = height * 0.42; 
      
      firstPage.drawText(studentName, {
        x: textX,
        y: textY,
        size: fontSize,
        font: font,
        color: rgb(0.1, 0.1, 0.1), // Very dark grey/almost black for elegance
      });

      // Save and Download
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `${rollNo}_${formattedEventName}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setMessage(`Success! Downloaded certificate for ${studentName}.`);
    } catch (err: any) {
      console.error(err);
      setIsError(true);
      setMessage(err.message || 'Error finding or generating certificate.');
    }

    setLoading(false);
  };

  const themeColors: Record<string, string> = {
    blue: "from-blue-500/20 to-blue-900/40 border-blue-500/30 text-blue-400 focus:ring-blue-500 hover:bg-blue-500/20",
    amber: "from-amber-500/20 to-amber-900/40 border-amber-500/30 text-amber-400 focus:ring-amber-500 hover:bg-amber-500/20"
  };

  const colors = themeColors[theme] || themeColors.blue;
  const colorParts = colors.split(' ');

  return (
    <div className={`bg-gradient-to-br ${colorParts[0]} ${colorParts[1]} border ${colorParts[2]} rounded-xl p-8 backdrop-blur-sm transition-all hover:shadow-lg relative overflow-hidden group`}>
      {/* Background Icon */}
      <FileText className={`absolute -right-6 -bottom-6 w-32 h-32 ${colorParts[3]} opacity-10 group-hover:opacity-20 transition-opacity`} />
      
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white mb-2 font-heading">{eventName}</h3>
        <p className={`mb-6 ${colorParts[3]}`}>Download your certificate of participation</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-neutral-400 mb-2">Select Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className={`w-full bg-neutral-900/50 border ${colorParts[2]} rounded-lg px-4 py-3 text-white outline-none focus:ring-2 ${colorParts[4]} transition-all`}
            >
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-neutral-400 mb-2">Roll Number</label>
            <div className="relative flex gap-2">
              <input
                type="text"
                placeholder="e.g. 24BCE10234"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value.toUpperCase())}
                className={`flex-1 bg-neutral-900/50 border ${colorParts[2]} rounded-lg pl-4 py-3 text-white outline-none focus:ring-2 ${colorParts[4]} transition-all placeholder:text-neutral-600 uppercase`}
              />
              <button
                onClick={handleSearch}
                disabled={loading || !rollNo}
                className={`px-6 py-3 border ${colorParts[2]} rounded-lg ${colorParts[3]} ${colorParts[5]} transition-all disabled:opacity-50 flex items-center justify-center gap-2`}
              >
                {loading ? <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"></div> : <><Download size={20} /> Download</>}
              </button>
            </div>
          </div>

          {message && (
            <div className={`mt-4 p-3 rounded-lg flex items-start gap-3 ${isError ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-green-500/10 border border-green-500/20 text-green-400'}`}>
              <div className="text-sm">
                <span className="font-semibold">{isError ? 'Error: ' : ''}</span>
                {message}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 🔹 Main Portal
const CertificatePortal = () => {
  return (
    <section className="min-h-screen bg-neutral-950 text-white px-4 py-20">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-heading text-orange-400 mb-2">Robotics Club Certificate Portal</h1>
        <p className="text-neutral-400 text-lg">Find and download your certificates for Robotics Club events</p>
      </header>

      <div className="max-w-xl mx-auto grid grid-cols-1 gap-6">
        <CertificateCard eventName="Control Theory Bootcamp" theme="blue" />
      </div>
    </section>
  );
};

export default CertificatePortal;
