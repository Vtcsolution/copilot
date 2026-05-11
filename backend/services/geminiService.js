// backend/services/geminiService.js
const fetchCareerData = async (careerTitle) => {
  try {
    console.log(`📡 Fetching LIVE from Gemini API for: ${careerTitle}`);
    
    const API_KEY = process.env.GEMINI_API_KEY;
    
    // CURRENTLY AVAILABLE MODELS (May 2026)
    const modelsToTry = [
      'gemini-3-flash-preview',    // Newest model
      'gemini-3-pro-preview',       // Latest pro model  
      'gemini-2.5-flash',           // Still available
      'gemini-2.5-pro'              // Available
    ];
    
    let lastError = null;
    
    for (const model of modelsToTry) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
        
        console.log(`Trying model: ${model}`);
        
        const requestBody = {
          contents: [{
            parts: [{
              text: `For the career "${careerTitle}", return ONLY valid JSON in this exact format (no markdown, no backticks):
{
  "salaryRange": "average salary in USD (e.g., $50,000 - $80,000)",
  "growthRate": "growth percentage with % sign (e.g., 15%)",
  "requiredSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"],
  "commonRoles": ["role1", "role2", "role3"],
  "industryTrends": "brief 1-sentence trend",
  "educationRequired": "typical education requirement"
}`
            }]
          }]
        };
        
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody)
        });
        
        if (response.ok) {
          const data = await response.json();
          const text = data.candidates[0].content.parts[0].text;
          const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
          const careerData = JSON.parse(cleanText);
          console.log(`✅ Gemini API success with model: ${model}`);
          return careerData;
        } else {
          const errorData = await response.json();
          console.log(`Model ${model} failed:`, errorData.error?.message);
          lastError = errorData;
        }
      } catch (err) {
        console.log(`Model ${model} error:`, err.message);
        lastError = err;
      }
    }
    
    throw new Error(`All models failed: ${JSON.stringify(lastError)}`);
    
  } catch (error) {
    console.error(`❌ API error:`, error.message);
    return getFallbackData(careerTitle);
  }
};

// Fallback function (always works)
const getFallbackData = (careerTitle) => {
  console.log(`📋 Using fallback data for: ${careerTitle}`);
  
  const careers = {
    "digital marketer": {
      salaryRange: "$50,000 - $80,000",
      growthRate: "15%",
      requiredSkills: ["SEO", "Social Media", "Google Analytics", "Content Writing", "Email Marketing"],
      commonRoles: ["SEO Specialist", "Social Media Manager", "Content Marketer"],
      industryTrends: "Digital marketing continues to grow as businesses shift online.",
      educationRequired: "Bachelor's degree in Marketing"
    },
    "graphic designer": {
      salaryRange: "$45,000 - $75,000",
      growthRate: "13%",
      requiredSkills: ["Adobe Photoshop", "Illustrator", "Typography", "Figma", "Color Theory"],
      commonRoles: ["Visual Designer", "Brand Designer", "UI Designer"],
      industryTrends: "Graphic design remains essential for branding.",
      educationRequired: "Bachelor's degree or portfolio"
    },
    "frontend developer": {
      salaryRange: "$75,000 - $120,000",
      growthRate: "22%",
      requiredSkills: ["HTML", "CSS", "JavaScript", "React", "Git"],
      commonRoles: ["React Developer", "UI Developer", "Web Developer"],
      industryTrends: "Frontend development continues to grow.",
      educationRequired: "Bachelor's degree or bootcamp"
    }
  };
  
  const key = careerTitle.toLowerCase();
  for (const [name, data] of Object.entries(careers)) {
    if (key.includes(name)) return data;
  }
  
  return {
    salaryRange: "$50,000 - $80,000",
    growthRate: "12%",
    requiredSkills: ["Communication", "Teamwork", "Problem Solving"],
    commonRoles: [careerTitle, `Senior ${careerTitle}`],
    industryTrends: "Steady growth field.",
    educationRequired: "Bachelor's degree"
  };
};

module.exports = { fetchCareerData };