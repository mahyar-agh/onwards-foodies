"use client";

import { useRef, useState } from "react";
import classes from "./imagePicker.module.css";
import Image from "next/image";

export default function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();

  const imageInput = useRef();
  function handleImageClick() {
    imageInput.current.click();
  }

  function handlePickImage(event) {
    const imageFile = event.target.files[0];

    if (!imageFile) {
      setPickedImage(null);
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      setPickedImage(fileReader.result);
    };

    fileReader.readAsDataURL(imageFile);
  }

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!pickedImage && <p>No image picked yet!</p>}
          {pickedImage && (
            <Image src={pickedImage} alt="selected image from user." fill />
          )}
        </div>
        <input
          className={classes.input}
          type="file"
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          ref={imageInput}
          onChange={handlePickImage}
        />
        <button
          className={classes.button}
          type="button"
          onClick={handleImageClick}
        >
          Pick an image
        </button>
      </div>
    </div>
  );
}
