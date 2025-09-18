const imageUpload = document.getElementById("imageUpload");
const previewImage = document.getElementById("previewImage");
const previewBox = document.getElementById("previewBox");

const resizeBtn = document.getElementById("resizeBtn");
const downloadLink = document.getElementById("downloadLink");

const resultBox = document.getElementById("resultBox");
const resultImage = document.getElementById("resultImage");

let originalImage = null;

// Upload & preview original
imageUpload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      previewImage.src = event.target.result;
      previewImage.style.display = "block";

      originalImage = new Image();
      originalImage.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Resize, compress & show preview
resizeBtn.addEventListener("click", () => {
  if (!originalImage) {
    alert("Please upload an image first!");
    return;
  }

  const width = parseInt(document.getElementById("width").value) || originalImage.width;
  const height = parseInt(document.getElementById("height").value) || originalImage.height;
  const quality = parseFloat(document.getElementById("quality").value);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(originalImage, 0, 0, width, height);

  canvas.toBlob(
    (blob) => {
      const url = URL.createObjectURL(blob);

      // show preview of resized image
      resultImage.src = url;
      resultImage.style.display = "block";
      resultBox.style.display = "block";

      // setup download link
      downloadLink.href = url;
      downloadLink.download = "resized-image.jpg";
      downloadLink.style.display = "block";
    },
    "image/jpeg",
    quality
  );
});
