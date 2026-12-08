import { useState } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";

function ImageUploader() {

  const [image, setImage] = useState<File | null>(null);

  const handleImageChange = (file: File | undefined) => {

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    setImage(file);
  };

  const imageURL = image
    ? URL.createObjectURL(image)
    : null;

  return (

    <div className="max-w-3xl">

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">

        <h2 className="text-xl font-semibold mb-2">
          Upload Image
        </h2>

        <p className="text-zinc-400 text-sm mb-6">
          Upload an image containing blurred numerical text.
        </p>

        {!image ? (

          <label
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              const file = event.dataTransfer.files[0]

              handleImageChange(file)
            }}
            className ="flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 rounded-xl p-12 cursor-pointer hover:border-violet-500 transition">
            
            <Upload size={35} className="text-violet-300 mb-4"></Upload>

            <p className="text-white font-medium">
              Click or drag an image here
            </p>

            <p className="text-zinc-500 text-sm mt-2">
              PNG, JPG or JPEG
            </p>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(event) =>
                handleImageChange(event.target.files?.[0])
              }
            />
            

          </label>
          

        ) : (

          <div className="relative">

            <img
              src={imageURL!}
              alt="Uploaded preview"
              className="w-full max-h-96 object-contain rounded-xl bg-black"
            />

            <button
              onClick={() => setImage(null)}
              className="absolute top-3 right-3 bg-red-600 p-2 rounded-lg hover:bg-red-700"
            >
              <X size={18} />
            </button>

            <div className="mt-4 flex items-center gap-3">

              <ImageIcon className="text-violet-400" />

              <div>
                <p className="text-sm text-white">
                  {image.name}
                </p>

                <p className="text-xs text-zinc-500">
                  {(image.size / 1024).toFixed(2)} KB
                </p>
              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default ImageUploader;