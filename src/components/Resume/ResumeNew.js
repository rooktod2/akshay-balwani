import React, { useEffect, useRef, useState } from "react";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import pdf from "../../Assets/akshay_balwani.pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const frame = useRef(null);
  const [width, setWidth] = useState(800);
  const [pages, setPages] = useState(0);

  // Fit the PDF to the column so it stays readable on phones.
  useEffect(() => {
    const measure = () => {
      if (frame.current) setWidth(Math.min(frame.current.clientWidth, 900));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <main id="main" className="page">
      <header className="page-head wrap">
        <h1>Resume</h1>
        <p>The same CV I send with applications.</p>
        <div className="actions">
          <a
            className="btn btn-solid"
            href={pdf}
            download="Akshay-Balwani-CV.pdf"
          >
            <FiDownload aria-hidden="true" /> Download CV
          </a>
          <a
            className="btn btn-ghost"
            href={pdf}
            target="_blank"
            rel="noreferrer"
          >
            <FiExternalLink aria-hidden="true" /> Open in a new tab
          </a>
        </div>
      </header>

      <div className="wrap">
        <div className="resume-frame" ref={frame}>
          <Document
            file={pdf}
            onLoadSuccess={({ numPages }) => setPages(numPages)}
            loading={<p className="plain">Loading the CV…</p>}
            error={
              <p className="plain">
                The preview didn't load. Use Download CV above to get the PDF.
              </p>
            }
          >
            {Array.from({ length: pages }, (_, i) => (
              <Page
                key={i}
                pageNumber={i + 1}
                width={width}
                renderTextLayer={false}
                className="resume-page"
              />
            ))}
          </Document>
        </div>
      </div>
    </main>
  );
}

export default ResumeNew;
