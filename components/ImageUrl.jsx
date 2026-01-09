"use client";

import React, { useState } from "react";
import { storage } from "@/Firebase";
import {
  ref,
  uploadBytesResumable,
  getStorage,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { TrashIcon, X } from "lucide-react";

export const ImageURL = ({ photoUrls, setPhotoUrls }) => {
  const [selectedImages, setSelectedImages] = useState([]);
  const [progress, setProgress] = useState("");

  const handleImageChange = (e) => {
    const files = e.target.files;
    const imagesArray = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();

      reader.onloadend = () => {
        imagesArray.push(reader.result);

        if (imagesArray.length === files.length) {
          setSelectedImages(imagesArray);
        }
      };

      reader.readAsDataURL(file);
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    const files = e.target[0].files;
    uploadImages(files);
  };

  const uploadImages = async (files) => {
    const storage = getStorage();
    const arr = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const resultString = `products-images/${Date.now()}_${file.name}`;

      const storageRef = ref(storage, resultString);

      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          console.log("Upload is " + progress + "% done");
          setProgress(progress);
          switch (snapshot.state) {
            case "paused":
              console.log("Upload is paused");
              break;
            case "running":
              console.log("Upload is running");
              break;
          }
        },
        (error) => {
          console.log(error);
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            arr.push(downloadURL);
            setPhotoUrls(arr);
          });
        }
      );
    }
  };

  const handleRemoveImage = (index) => {
    setSelectedImages((prevState) => prevState.filter((_, i) => i !== index));
  };

  const deleteImage = async (index) => {
    const newArr = [...photoUrls];
    const deletedImageUrl = newArr.splice(index, 1)[0];
    setPhotoUrls(newArr);
    const imageName = deletedImageUrl.split("/").pop();
    const imageRef = ref(storage, `products-images/${imageName}`);
    await deleteObject(imageRef);
  };

  return (
    <div className="mt-2 flex flex-col justify-center rounded-lg border border-dash w-full">
      <div className="bg-gray-100 p-2 rounded-md shadow-md">
        <div className="flex items-center justify-center text-center">
          <form onSubmit={handleUpload}>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              className="md:px-20 justify-center text-xs rounded-lg cursor-pointer file:bg-gray-900 file:text-white file:px-4 file:py-2 file:rounded-md file:text-xs hover:file:bg-gray-700"
            />
            <p className="text-gray-600 text-xs mt-2">
              Select product image(s) and click upload
            </p>
            <button
              type="submit"
              className="mt-2 py-1.5 w-40 bg-gray-900 text-white font-semibold px-4 text-xs"
            >
              Upload images
            </button>
          </form>
        </div>

        {selectedImages.length > 0 && (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {selectedImages.map((image, index) => (
              <div key={index} className="relative">
                <img
                  key={index}
                  src={image}
                  alt={`preview-${index}`}
                  className="rounded-lg h-20 w-20 object-cover shadow-md"
                />
                <X
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-2 left-2 text-red-500 bg-white rounded-full p-1 cursor-pointer"
                />
              </div>
            ))}
          </div>
        )}
      </div>
      <p>{progress}% uploaded</p>

      {/* Display uploaded images */}
      <div className="py-2 flex justify-center items-center gap-2 overflow-scroll">
        {photoUrls.length > 0 &&
          photoUrls.map((imageURL, index) => (
            <div key={index} className="relative">
              <img
                src={imageURL}
                alt={`Uploaded ${index}`}
                className="w-20 h-20 rounded-md shadow-md"
              />
              <button
                onClick={() => deleteImage(index)}
                className="absolute top-0 right-0 bg-red-500 p-1 text-white rounded-full text-sm"
              >
                X
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};
