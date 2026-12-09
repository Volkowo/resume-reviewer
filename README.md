# Resume Reviewer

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
- **Requirement Match Classification** → Evaluates each requirement against the submitted resume and classifies it into one of four categories:
  - **Explicit Match** →  The resume directly states or demonstrates the requirement.
  - **Strong Implicit Match** → The resume provides strong indirect evidence of the requirement without explicitly stating it.
  - **Weak Implicit Match** → The resume provides limited, indirect, or transferable evidence of the requirement.
  - **No Match** → No relevant evidence of the requirement is found in the resume.
- **Match Breakdown** → Displays the number of requirements belonging to each match classification.
- **Supporting Evidence and Explanations** → Provides evidence extracted from the submitted resume, where available, alongside an explanation of each match classification.
- **Improvement Suggestions** → Provides recommendations to improve resume alignment with the job description, without fabricating skills, qualifications, or experiences.

### Match Classification

As stated in [Features](#features), each requirement will be evaluated against the resume and the result will be classified into one of four match classification:

1. **Explicit Match** →  The resume directly states or demonstrates the requirement.
2. **Strong Implicit Match** → The resume provides strong indirect evidence of the requirement without explicitly stating it.
3. **Weak Implicit Match** → The resume provides limited, indirect, or transferable evidence of the requirement.
4. **No Match** → No relevant evidence of the requirement is found in the resume.

## Technology Stack

## Roadmap

## Limitations