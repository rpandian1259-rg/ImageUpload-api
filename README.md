# image upload api

This is a simple image upload api made with express, multer and sharp.

The api accepts jpeg, png and webp images. Every uploaded image is resized,
compressed and saved as a webp image.

## features

- single image upload
- multiple image upload
- image type validation
- maximum file size of 2 mb
- maximum of 4 images for multiple upload
- image resize up to 500px
- temporary file cleanup

## install

Install the project dependencies:

```bash
npm install
```

## run the project

Start the server with:

```bash
node server.js
```

The server runs on:

```text
http://localhost:5000
```

## api endpoints

### upload one image

```text
POST /api/single
```

Use `image` as the form-data field name.

Example using curl:

```bash
curl -X POST http://localhost:5000/api/single \
  -F "image=@image.jpg"
```

### upload multiple images

```text
POST /api/multiple
```

Use `image` as the form-data field name for every file.

Example using curl:

```bash
curl -X POST http://localhost:5000/api/multiple \
  -F "image=@image1.jpg" \
  -F "image=@image2.png"
```

## response

After a successful upload, the api returns the uploaded file name and path.

Example:

```json
{
  "message": "Single image uploaded successfully",
  "file": {
    "filename": "generated-file-name.webp",
    "path": "/upload/generated-file-name.webp"
  }
}
```

Uploaded images can be viewed from:

```text
http://localhost:5000/upload/file-name.webp
```

## project structure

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
|-- temp/
`-- upload/
```
