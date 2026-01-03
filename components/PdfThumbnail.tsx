// import React from "react";

// interface PdfThumbnailProps {
//   src: string;
// }

// const PdfThumbnail = ({ src }: PdfThumbnailProps) => {
//   return (
//     <div className="w-full h-[600px] bg-white rounded-md overflow-hidden shadow-sm">
//       <iframe
//         title="pdf-preview"
//         src={src}
//         className="w-full h-full"
//       />
//     </div>
//   );
// };

// export default PdfThumbnail;

import React from "react";

interface PdfThumbnailProps {
  src: string | null;
}

const PdfThumbnail = ({ src }: PdfThumbnailProps) => {
  if (!src) {
    return (
      <div className="w-full h-[600px] bg-white rounded-md flex items-center justify-center text-muted-foreground">
        No PDF to preview
      </div>
    );
  }

  return (
    <div className="w-full h-[600px] bg-white rounded-md overflow-hidden shadow-sm border">
      <iframe
        title="pdf-preview"
        src={src}
        className="w-full h-full"
        sandbox="allow-scripts allow-same-origin"
        allow="autoplay"
      />
    </div>
  );
};

export default PdfThumbnail;
