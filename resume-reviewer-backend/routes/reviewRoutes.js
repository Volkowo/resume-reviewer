const { GeminiReviewer } = require('../services/geminiReviewer');
const reviewer = new GeminiReviewer();
var requirement = {
    totalRequirement: 0,
    explicitMatch: 0,
    implicitStrong: 0,
    implicitWeak: 0,
    noneMatch: 0
}

function route(app) {
    app.post('/api/review', async function (req, res) {
        if (!req.body) {
            return res.status(400).json({ message: 'Invalid input. Please provide a job description and resume.' });
        }

        const { jobDesc, resume } = req.body;

        if(typeof jobDesc !== 'string' || !jobDesc.trim()) {
            return res.status(400).json({ message: 'Invalid input. Please provide a valid job description.' });
        }

        if(typeof resume !== 'string' || !resume.trim()) {
            return res.status(400).json({ message: 'Invalid input. Please provide a valid resume.' });
        }

        try {
            const feedback = await reviewer.review(resume, jobDesc);

            return res.json({ feedback });
        } catch (err) {
            console.error('Error during review:', {status: err?.status, message: err?.message});

            if (err?.status === 503){
                return res.status(503).json({ message: 'The review service is currently busy. Please try again later.'});
            }
            return res.status(500).json({ message: 'An error occurred while processing the review.'});
        }
    });
}

function countRequirement(requirements) {
    var explicitMatch = 0;
    var implicitStrong = 0;
    var implicitWeak = 0;
    var noneMatch = 0;

    for (const requirement of requirements) {
        switch(requirement.matchType) {
            case "explicitMatch":
                explicitMatch++;
                break;
            case "implicitWeak":
                implicitWeak++;
                break;
            case "implicitStrong":
                implicitStrong++;
                break;
            case "none":
                noneMatch++;
                break;
        }
    }

    return { explicitMatch, implicitStrong, implicitWeak, noneMatch, totalRequirement: requirements.length };
}

module.exports = {route};
