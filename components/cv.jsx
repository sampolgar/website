// The CV page: links above an embedded PDF.
// <CV pdf="/content/cv.pdf" overleaf="https://www.overleaf.com/..." />
export function CV({ pdf, overleaf }) {
  return (
    <>
      <div className="cv-actions">
        <a href={pdf}>Open PDF</a>
        <a href={pdf} download="Sam-Polgar-CV.pdf">
          Download
        </a>
        {overleaf && (
          <a href={overleaf} target="_blank" rel="noopener noreferrer">
            Overleaf Template ↗
          </a>
        )}
      </div>
      <iframe src={`${pdf}#view=FitH`} title="Sam Polgar's CV" className="cv-embed" />
    </>
  );
}
