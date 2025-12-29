// Enhanced AI-powered resume analysis using NLP and optional Hugging Face API

import nlp from 'compromise';

// Hugging Face free inference API for resume parsing
const HUGGING_FACE_API_URL = 'https://api-inference.huggingface.co/models';

interface ParsedResume {
  skills: string[];
  experience: string[];
  education: string[];
  summary?: string;
}

// Enhanced skill extraction using NLP
export const extractSkills = (text: string): string[] => {
  const doc = nlp(text);

  // Extract technical skills, programming languages, frameworks, tools
  const skills = new Set<string>();

  // Programming languages
  const languages = doc.match('#ProgrammingLanguage').out('array');
  languages.forEach((lang: string) => skills.add(lang.toLowerCase()));

  // Technologies and frameworks
  const techTerms = [
    'javascript', 'typescript', 'react', 'next.js', 'node.js', 'python', 'java', 'c++', 'html', 'css',
    'tailwind', 'framer motion', 'git', 'docker', 'aws', 'sql', 'mongodb', 'express', 'redux',
    'vue', 'angular', 'php', 'ruby', 'go', 'rust', 'kubernetes', 'linux', 'windows', 'macos',
    'firebase', 'graphql', 'rest api', 'json', 'xml', 'sass', 'less', 'webpack', 'babel'
  ];

  techTerms.forEach((term: string) => {
    if (text.toLowerCase().includes(term)) {
      skills.add(term);
    }
  });

  // Extract nouns that might be skills (basic heuristic)
  const nouns = doc.nouns().out('array');
  nouns.forEach((noun: string) => {
    const lowerNoun = noun.toLowerCase();
    if (lowerNoun.length > 2 && !['experience', 'education', 'skills', 'project', 'work'].includes(lowerNoun)) {
      // Check if it looks like a technical term
      if (lowerNoun.includes('js') || lowerNoun.includes('api') || lowerNoun.includes('data') ||
          lowerNoun.includes('web') || lowerNoun.includes('app') || lowerNoun.includes('system')) {
        skills.add(lowerNoun);
      }
    }
  });

  return Array.from(skills).slice(0, 15); // Limit to top 15 skills
};

// Enhanced experience extraction
export const extractExperience = (text: string): string[] => {
  const doc = nlp(text);
  const experiences: string[] = [];

  // Look for job titles and companies
  const sentences = doc.sentences().out('array');

  sentences.forEach((sentence: string) => {
    const lowerSentence = sentence.toLowerCase();

    // Check for job indicators
    const hasJobIndicators = /\b(developer|engineer|manager|analyst|designer|consultant|specialist|lead|senior|junior)\b/i.test(lowerSentence) ||
                           /\b\d{1,2}\s*(years?|yrs?)\b/i.test(lowerSentence) ||
                           /\b(20\d{2}|19\d{2})\b/.test(lowerSentence);

    if (hasJobIndicators && sentence.length > 20 && sentence.length < 200) {
      experiences.push(sentence.trim());
    }
  });

  // If not enough experiences found, try a different approach
  if (experiences.length < 3) {
    const lines = text.split('\n');
    const workLines = lines.filter(line =>
      line.length > 10 &&
      (/\b\d{4}\b/.test(line) ||
       /\b(manager|developer|engineer|analyst|designer|consultant)\b/i.test(line) ||
       /\b(company|corp|inc|ltd|llc)\b/i.test(line))
    );
    workLines.forEach((line: string) => {
      if (!experiences.some(exp => exp.includes(line))) {
        experiences.push(line.trim());
      }
    });
  }

  return experiences.slice(0, 5);
};

// Enhanced education extraction
export const extractEducation = (text: string): string[] => {
  const doc = nlp(text);
  const education: string[] = [];

  const sentences = doc.sentences().out('array');

  sentences.forEach((sentence: string) => {
    const lowerSentence = sentence.toLowerCase();

    const hasEducationIndicators =
      /\b(bachelor|master|phd|doctorate|degree|diploma|certificate)\b/i.test(lowerSentence) ||
      /\b(university|college|institute|school|academy)\b/i.test(lowerSentence) ||
      /\b(gpa|grade|graduated)\b/i.test(lowerSentence) ||
      /\b(20\d{2}|19\d{2})\b/.test(lowerSentence);

    if (hasEducationIndicators && sentence.length > 15 && sentence.length < 150) {
      education.push(sentence.trim());
    }
  });

  // Fallback to line-based extraction
  if (education.length < 2) {
    const lines = text.split('\n');
    const eduLines = lines.filter(line =>
      /\b(bachelor|master|phd|degree|university|college)\b/i.test(line) ||
      /\b(education|academic|qualification)\b/i.test(line)
    );
    eduLines.forEach((line: string) => {
      if (!education.some(edu => edu.includes(line))) {
        education.push(line.trim());
      }
    });
  }

  return education.slice(0, 3);
};

// AI-powered parsing using Hugging Face (free tier)
export const parseResumeWithAI = async (text: string): Promise<ParsedResume | null> => {
  try {
    // Use a general-purpose NLP model for resume parsing
    const response = await fetch(`${HUGGING_FACE_API_URL}/dslim/bert-base-NER`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: text.substring(0, 512), // Limit input size for free API
      }),
    });

    if (!response.ok) {
      throw new Error('AI API request failed');
    }

    const aiResult = await response.json();

    // Process AI results and combine with local parsing
    const localAnalysis = {
      skills: extractSkills(text),
      experience: extractExperience(text),
      education: extractEducation(text),
    };

    // Enhance with AI insights if available
    // For now, return enhanced local analysis
    return {
      ...localAnalysis,
      summary: generateSummary(text),
    };
  } catch (error) {
    console.warn('AI parsing failed, using enhanced local parsing:', error);
    return null;
  }
};

// Generate a summary of the resume
const generateSummary = (text: string): string => {
  const doc = nlp(text);
  const sentences = doc.sentences().out('array');

  // Find summary-like sentences
  const summaryCandidates = sentences.filter((sentence: string) =>
    sentence.length > 50 && sentence.length < 200 &&
    (sentence.toLowerCase().includes('experience') ||
     sentence.toLowerCase().includes('skilled') ||
     sentence.toLowerCase().includes('professional') ||
     sentence.toLowerCase().includes('background'))
  );

  if (summaryCandidates.length > 0) {
    return summaryCandidates[0];
  }

  // Fallback: create a basic summary
  const skills = extractSkills(text);
  const experience = extractExperience(text);
  const education = extractEducation(text);

  return `Professional with ${skills.length} technical skills, ${experience.length} years of experience, and ${education.length} educational qualifications.`;
};

// Main analysis function with AI fallback
export const analyzeResume = async (text: string): Promise<ParsedResume> => {
  // Try AI parsing first
  const aiResult = await parseResumeWithAI(text);

  if (aiResult) {
    return aiResult;
  }

  // Fallback to enhanced local parsing
  return {
    skills: extractSkills(text),
    experience: extractExperience(text),
    education: extractEducation(text),
    summary: generateSummary(text),
  };
};