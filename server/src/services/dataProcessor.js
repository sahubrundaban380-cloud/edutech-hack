import csv from 'csv-parser';
import fs from 'fs';
import pdf from 'pdf-parse';

export const parseFile = async (filePath, mimetype) => {
    if (mimetype === 'text/csv' || mimetype === 'application/vnd.ms-excel') {
        return parseCSV(filePath);
    } else if (mimetype === 'application/pdf') {
        return parsePDF(filePath);
    } else {
        // efficient text read for txt, md, json, etc.
        return fs.promises.readFile(filePath, 'utf-8');
    }
};

const parseCSV = (filePath) => {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results)) // returns array of objects
            .on('error', (error) => reject(error));
    });
};

const parsePDF = async (filePath) => {
    const dataBuffer = await fs.promises.readFile(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
};
