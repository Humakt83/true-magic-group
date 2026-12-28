import exif from 'exif';
import fs from 'fs';

const { ExifImage } = exif;

const GALLERY_DIRECTORY = '../src/lib/images/Gallery';

async function readFile(fileName) {
  let imageData;
  try {
    imageData = await (new Promise((resolve, reject) => 
      new ExifImage({ image: `${GALLERY_DIRECTORY}/${fileName}` }, (error, exifData) => {
        console.log('Reading file', fileName);
        if (error) {
          resolve({ imageName: fileName})
        } else {
          resolve({ imageName: fileName, created: exifData.exif.CreateDate })
        }        
      })
    ));
  } catch (error) {
    console.log('Error: ' + error?.message ?? error);
  }
  console.log(imageData)
  return imageData;
}

const fileNames = await (new Promise((resolve, reject) => {
  fs.readdir(GALLERY_DIRECTORY, (error, files) => {
    if (error) {
      reject()
    } else {
      resolve(files);
    }
  })}))
console.log('Folder contains ', fileNames.length, 'files')
const fileData = await Promise.all(fileNames.map(file => readFile(file)));
const imageFiles = fileData.filter(imageData => !!imageData);
console.log('Succesfully read', imageFiles.length, 'files')
fs.writeFileSync("gallery.json", JSON.stringify(imageFiles));