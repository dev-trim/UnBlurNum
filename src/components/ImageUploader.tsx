import { useState } from "react";

function ImageUploader() {

  const [image, setImage] = useState<File | null>(null);

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={(event) => {
          const selectedFile = event.target.files?.[0];

          if (selectedFile) {
            setImage(selectedFile);
          }
        }}
      />

      {image && <p>{image.name}</p>}
    </div>
  );
}

export default ImageUploader;