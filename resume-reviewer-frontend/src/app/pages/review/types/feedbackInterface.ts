export interface ReviewFeedback {
    reviewSummary: string;
    requirements: OutputRequirements[];
    suggestedActions: OutputSuggestedAction[]
}

interface OutputEvidence {
    evidenceID: string;
    sourceID: string;
    sourceType: string;
    sourceText: string;
}

interface OutputRequirements {
    requirementID: string;
    requirementText: string;
    matchType: 'explicitMatch' | 'implicitStrong' | 'implicitWeak' | 'none';
    explanation: string;
    evidence: OutputEvidence[];
}

interface OutputSuggestedAction {
    actionID: string;
    requirementID: string;
    actionText: string;
    explanation: string;
    evidence: OutputEvidence[];
}