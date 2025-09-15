const express = require('express');

const router = express.Router();

// Mock database
const ratings = {};

// Submit a rating
router.post('/submit', (req, res) => {
    const { storeId, rating } = req.body;

    if (!storeId || typeof rating !== 'number' || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Invalid storeId or rating' });
    }

    if (!ratings[storeId]) {
        ratings[storeId] = [];
    }

    ratings[storeId].push(rating);
    res.status(201).json({ message: 'Rating submitted successfully' });
});

// Update a rating
router.put('/update', (req, res) => {
    const { storeId, oldRating, newRating } = req.body;

    if (!storeId || typeof oldRating !== 'number' || typeof newRating !== 'number' || newRating < 1 || newRating > 5) {
        return res.status(400).json({ message: 'Invalid input' });
    }

    if (!ratings[storeId] || !ratings[storeId].includes(oldRating)) {
        return res.status(404).json({ message: 'Rating not found' });
    }

    const index = ratings[storeId].indexOf(oldRating);
    ratings[storeId][index] = newRating;
    res.status(200).json({ message: 'Rating updated successfully' });
});

// Fetch average rating per store
router.get('/average/:storeId', (req, res) => {
    const { storeId } = req.params;

    if (!ratings[storeId] || ratings[storeId].length === 0) {
        return res.status(404).json({ message: 'No ratings found for this store' });
    }

    const averageRating = ratings[storeId].reduce((sum, r) => sum + r, 0) / ratings[storeId].length;
    res.status(200).json({ storeId, averageRating });
});

module.exports = router;