# Resume Reviewer

---

## Table of Contents

- [Overview](#overview)
  - [AI Disclaimer](#ai-disclaimer)
- [Features](#features)
  - [Match Classification](#match-classification)
- [Technology Stack](#technology-stack)
- [Roadmap](#roadmap)
- [Limitations](#limitations)
- [Out of Scope](#out-of-scope)

---

## Overview

Resume Reviewer is an AI-powered web application that evaluates a submitted resume against a job description, classifies individual requirements based on the available evidence, and provides actionable recommendations for improvement. Rather than assigning an overall resume compatibility score, the application focuses on requirement-level analysis.

This project came from my personal experience of using AI to evaluate whether my resume have met all the requirements listed in a job description, and whether those requirements were demonstrated explicitly or implicitly. I thought that turning this process into my own mini-project would be an interesting idea, as it would allow me to use the application for my own job hunting while also showcasing my software development skills to future employers.
Another purpose of this project is to further my understanding and practical experience with AI-assisted development. Throughout development, I have used OpenAI Codex within my IDE (Visual Studio Code). I believe that AI should be used to assist developers, rather than replace their knowledge, responsibilities, or problem-solving abilities.

The project is still a work in progress. Most of the core functionalities have been implemented, including AI integration, requirement classification, and the presentation of review results. The frontend currently features a functional user interface (that will be improved on future revisions), with further improvements to the usability, testing, and reliability planned for future development.

Planned features and improvements are detailed in the [Roadmap](#roadmap).

### AI Disclaimer

I’ve stated in the overview that I used OpenAI Codex throughout the development. Additionally, I’m also integrating Gemini API into the actual website for the back-end. AI is used in this project in two distinct ways: as a development assistant and as a functional component of the application.

#### AI-Assisted Development

Throughout development, I have mostly used Codex to:

- Discuss potential implementation approaches and design decisions.
- Troubleshoot bugs and investigate technical issues.
- Learn new and unfamiliar technologies, such as the Google Gemini API.
- Refine the wording of AI prompts and structured output instructions.

99% The codebase was written and implemented by me, with some frontend components adapted from Bootstrap's official examples.
One of the more significant uses of Codex during development was refining the prompts and structured output instructions for the Gemini API. As English is my second language, I used Codex to help make these instructions clearer, more detailed, and less ambiguous.

#### AI Integration

The application integrates the Google Gemini API into its backend to analyse resumes against job descriptions, classify requirement matches, identify supporting evidence, and generate improvement recommendations. The AI-generated responses follow a predefined structured output schema, allowing the application to process and present the results consistently.

## Features

The current version of the application have the following features:

- **Resume and Job Description Input** → Allows users to submit their resume and job description as plain text for analysis.
- **Review Summary** → Provides a general assessment of how well the submitted resume addresses the requirements listed in the job description.
- **Job Requirement Extraction** → The API identifies individual requirements from the provided job description, including technical skills, qualifications, experience, and soft skills.
- **Requirement Match Classification** — Evaluates each requirement against the submitted resume and classifies it based on the available evidence. See [Match Classification](#match-classification) for further details.
- **Match Breakdown** → Displays the number of requirements belonging to each match classification.
- **Supporting Evidence and Explanations** → Provides evidence extracted from the submitted resume, where available, alongside an explanation of each match classification.
- **Improvement Suggestions** → Provides recommendations to improve resume alignment with the job description, without fabricating skills, qualifications, or experiences.

### Match Classification

As stated in [Features](#features), each requirement will be evaluated against the resume and the result will be classified into one of four match classification:

1. **Explicit Match** →  The resume directly states or demonstrates the requirement.
2. **Strong Implicit Match** → The resume provides strong indirect evidence of the requirement without explicitly stating it.
3. **Weak Implicit Match** → The resume provides limited, indirect, or transferable evidence of the requirement.
4. **No Match** → No relevant evidence of the requirement is found in the resume.

An example of each classification would look like this:

| Classification | Job Requirement | Resume Evidence |
| --- | --- | --- |
| **Explicit Match** | Experience with Angular | Developed a web application using Angular. |
| **Strong Implicit Match** | Problem-solving skills | Investigated and resolved a complex application defect. |
| **Weak Implicit Match** | Experience with PostgreSQL | Experience developing applications using MySQL. |
| **No Match** | Experience with Kubernetes | No relevant evidence found. |

## Technology Stack

```mermaid
flowchart TD
    A[Angular Frontend] <-->|HTTP / JSON| B[Express Backend]
    B <--> C[Google Gemini API]
    B --- D[Prompt Generation]
    B --- E[Schema Validation]
    B --- F[Response Processing]
```

(I asked AI to help make the flowchart since initially this part was really lengthy)

## Roadmap

### Core Functionality

- [x] Initial frontend and backend setup
- [x] Resume and job description input
- [x] Google Gemini API integration
- [x] Structured AI response generation
- [x] Requirement match classification
- [x] Requirement match breakdown
- [x] Improvement recommendations
- [x] Initial user interface styling
- [x] About page

### Testing and Reliability

- [x] Initial API error handling
- [ ] End-to-end testing
- [ ] Comprehensive edge case testing
- [ ] Further improvements to AI response reliability

### Future Development

- [ ] Public demo of the website
- [ ] MongoDB database integration
- [ ] Job application tracker (This one will be showcase-only if I publish a public demo)
- [ ] Resume file upload support
- [ ] Interactive resume preview
- [ ] Evidence highlighting within the resume
- [ ] Review history
- [ ] Additional user experience improvements

## Limitations

As the project is still a work in progress, the current implementation has several limitations:

- AI-generated reviews may contain inaccuracies, inconsistencies, or incorrect requirement classifications.
- Review results may vary between submissions, even when using the same resume and job description.
- The accuracy of the review depends on the quality, clarity, and completeness of the provided resume and job description.
- The current version of the application only evaluates evidence available in the submitted resume and cannot assess skills or experiences that are not documented.
- The application is currently dependent on the availability, rate limits, and usage quotas of the Google Gemini API as I am using the free token from Gemini.
- Resume and job description inputs are currently limited to plain text. Direct file uploads are not yet supported.

## Out of Scope

Resume Reviewer is designed to assist myself in reviewing and improving their resumes. It is not intended to:

- Replicate the behaviour of Applicant Tracking Systems (ATS).
- Determine a candidate's overall suitability for a role.
- Predict or guarantee whether a candidate will receive an interview or job offer.
- Replace professional recruitment or career advice.
- Fully automate the job application process.

In the case I make this public, *users are encouraged to critically evaluate the AI-generated feedback before making changes to their resumes.*
