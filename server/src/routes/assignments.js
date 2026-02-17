import express from 'express';
import multer from 'multer';
import { db } from '../db/index.js';
import { v4 as uuidv4 } from 'uuid';
import { parseFile } from '../services/dataProcessor.js';
import { ingestDocument, generateInsights, queryVectorStore } from '../services/ai.js';
import fs from 'fs';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Get all assignments
router.get('/', async (req, res) => {
    await db.read();
    res.json(db.data.assignments);
});

// Get single assignment
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    await db.read();
    const assignment = db.data.assignments.find(a => a.id === id);
    if (!assignment) return res.status(404).json({ error: 'Assignment not found' });
    res.json(assignment);
});

// Create assignment
router.post('/', async (req, res) => {
    const { title, description } = req.body;
    const newAssignment = { id: uuidv4(), title, description, createdAt: new Date() };
    await db.update(({ assignments }) => assignments.push(newAssignment));
    res.status(201).json(newAssignment);
});

// Upload submission
router.post('/:id/upload', upload.single('file'), async (req, res) => {
    const { id } = req.params;
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const { path: filePath, mimetype } = req.file;

    try {
        console.log(`Processing file: ${req.file.originalname} (${mimetype})`);
        // 1. Parse File
        const content = await parseFile(filePath, mimetype);

        let textContent = "";
        if (Array.isArray(content)) {
            textContent = content.map(row => JSON.stringify(row)).join('\n');
        } else {
            textContent = content;
        }

        // 3. Store submission record in DB WITH CONTENT (for direct analysis)
        const submissionId = uuidv4();
        await db.update(({ submissions }) => submissions.push({
            id: submissionId,
            assignmentId: id,
            filename: req.file.originalname,
            uploadedAt: new Date(),
            content: textContent // Storing full text for non-RAG approach
        }));

        // Clean up uploaded file
        await fs.promises.unlink(filePath);

        res.json({ message: 'File processed successfully', submissionId });
    } catch (error) {
        console.error("Upload error:", error);
        res.status(500).json({ error: 'Failed to process file' });
    }
});

// Generate Analysis
router.post('/:id/analyze', async (req, res) => {
    const { id } = req.params;

    // Fetch all submissions for this assignment from DB
    await db.read();
    const submissions = db.data.submissions.filter(s => s.assignmentId === id);

    if (!submissions || submissions.length === 0) {
        return res.json({ insights: "No submissions found to analyze. Please upload student work first." });
    }

    // Combine all submissions into one prompt context
    const combinedSubmissions = submissions.map((s, index) =>
        `--- Submission ${index + 1} (${s.filename}) ---\n${s.content}`
    ).join('\n\n');

    const systemPrompt = "You are an expert educational grading assistant. Analyze the set of student submissions provided to help a teacher understand class performance.";
    const userPrompt = `Identify common mistakes, recurring misconceptions, performance trends, and areas for improvement found in these submissions. Be specific and reference examples (anonymized) from the text if possible.
    
    Submissions:
    ${combinedSubmissions}
    
    Return the response in clear Markdown format.`;

    try {
        console.log("Generating insights via OpenRouter...");
        const insights = await generateInsights(systemPrompt, userPrompt);

        res.json({ insights });
    } catch (error) {
        console.error("Analysis error:", error);
        res.status(500).json({ error: 'Analysis failed' });
    }
});

export default router;
