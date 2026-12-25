# Image Upload API

A small Express API for uploading, validating, resizing, and converting images.
Uploaded JPEG, PNG, and WebP files are converted to WebP format and saved in the
`upload/` directory.

## Features

- Single-image and multiple-image upload endpoints
- JPEG, PNG, and WebP validation
- A maximum file size of 2 MB per image
- A maximum of four images per multiple-upload request
- Resizing to fit within 500 × 500 pixels without enlarging smaller images
- WebP output compressed at quality 80
- Automatic cleanup of temporary source files

## Requirements

- Node.js
- npm

## Installation

Install the project dependencies:

```bash
npm install
```

## Running the project

Start the server:

```bash
node server.js
```

The server listens on:

```text
http://localhost:5000
```

## API endpoints

### Upload one image

`POST /api/single`

Send the image as multipart form data using the field name `image`.

Example:

```bash
curl -X POST http://localhost:5000/api/single -F "image=@image.jpg"
```

### Upload multiple images

`POST /api/multiple`

Send up to four images as multipart form data. Use the field name `image` for
each file.

Example:

```bash
curl -X POST http://localhost:5000/api/multiple \
  -F "image=@image1.jpg" \
  -F "image=@image2.png"
```

## Responses

### Successful single upload

The API returns HTTP 200 and the generated WebP file name and URL path:

```json
{
  "message": "Single image uploaded successfully",
  "file": {
    "filename": "generated-file-name.webp",
    "path": "/upload/generated-file-name.webp"
  }
}
```

### Successful multiple upload

The API returns HTTP 200 with a `files` array containing one object per image:

```json
{
  "message": "Multiple images uploaded successfully",
  "files": [
    {
      "filename": "generated-file-name.webp",
      "path": "/upload/generated-file-name.webp"
    }
  ]
}
```

## Viewing uploaded images

Processed images are served statically at:

```text
http://localhost:5000/upload/generated-file-name.webp
```

## Error responses

Validation and upload errors return HTTP 400 with a JSON message:

```json
{
  "message": "Only JPEG, PNG and WebP images are allowed"
}
```

The API returns an error when no image is provided, the file is not a supported
image type, the file is larger than 2 MB, or more than four images are sent to
the multiple-upload endpoint.

## Project structure

```text
image-upload-api/
|-- controllers/
|   `-- uploadControllers.js
|-- middleware/
|   `-- uploadMiddleware.js
|-- routes/
|   `-- uploadRoutes.js
|-- server.js
|-- package.json
|-- temp/                  # Temporary source files; ignored by Git
`-- upload/                # Processed WebP files; ignored by Git
```
