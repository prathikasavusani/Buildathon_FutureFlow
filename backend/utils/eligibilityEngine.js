/**
 * Career Eligibility & Matching Engine
 * Calculates match scores based on user profile and career requirements
 */

// Education level hierarchy for comparison
const educationLevels = {
  '10th': 1,
  '12th': 2,
  'Undergraduate': 3,
  'Graduate': 4,
  'Postgraduate': 5,
  'Any': 0
};

/**
 * Calculate stream match score (Weight: 25%)
 */
const calculateStreamMatch = (userStream, careerStreams) => {
  if (!userStream || !careerStreams || careerStreams.length === 0) {
    return 0;
  }

  // Exact match
  if (careerStreams.includes(userStream)) {
    return 25;
  }

  // Career accepts any stream
  if (careerStreams.includes('Any')) {
    return 15;
  }

  return 0;
};

/**
 * Calculate education level match score (Weight: 20%)
 */
const calculateEducationMatch = (userEducation, requiredEducation) => {
  if (!userEducation || !requiredEducation) {
    return 0;
  }

  const userLevel = educationLevels[userEducation] || 0;
  const requiredLevel = educationLevels[requiredEducation] || 0;

  // User meets or exceeds requirement
  if (userLevel >= requiredLevel) {
    return 20;
  }

  // User is one level below
  if (userLevel === requiredLevel - 1) {
    return 10;
  }

  return 0;
};

/**
 * Calculate skills match score (Weight: 25%)
 */
const calculateSkillsMatch = (userSkills, careerRoadmap) => {
  if (!userSkills || userSkills.length === 0 || !careerRoadmap || careerRoadmap.length === 0) {
    return 0;
  }

  // Extract all required skills from career roadmap
  const requiredSkills = new Set();
  careerRoadmap.forEach(stage => {
    if (stage.requiredSkills && stage.requiredSkills.length > 0) {
      stage.requiredSkills.forEach(skill => requiredSkills.add(skill.toLowerCase()));
    }
  });

  if (requiredSkills.size === 0) {
    return 0;
  }

  // Count matching skills
  const userSkillsLower = userSkills.map(s => s.toLowerCase());
  let matchCount = 0;

  requiredSkills.forEach(reqSkill => {
    if (userSkillsLower.some(userSkill => 
      userSkill.includes(reqSkill) || reqSkill.includes(userSkill)
    )) {
      matchCount++;
    }
  });

  // Calculate percentage match
  const matchPercentage = matchCount / requiredSkills.size;
  return Math.round(matchPercentage * 25);
};

/**
 * Calculate interest match score (Weight: 15%)
 */
const calculateInterestMatch = (userInterests, careerCategory, careerTitle) => {
  if (!userInterests || userInterests.length === 0) {
    return 0;
  }

  const interestsLower = userInterests.map(i => i.toLowerCase());
  const categoryLower = careerCategory ? careerCategory.toLowerCase() : '';
  const titleLower = careerTitle ? careerTitle.toLowerCase() : '';

  // Full match with category
  if (interestsLower.some(interest => categoryLower.includes(interest) || interest.includes(categoryLower))) {
    return 15;
  }

  // Partial match with title
  if (interestsLower.some(interest => titleLower.includes(interest) || interest.includes(titleLower))) {
    return 10;
  }

  // Partial match
  const partialMatch = interestsLower.some(interest => {
    return categoryLower.split(' ').some(word => interest.includes(word) || word.includes(interest));
  });

  if (partialMatch) {
    return 7;
  }

  return 0;
};

/**
 * Calculate career goal alignment score (Weight: 15%)
 */
const calculateGoalAlignment = (careerGoals, careerCategory, careerTitle) => {
  if (!careerGoals) {
    return 0;
  }

  const goalsLower = careerGoals.toLowerCase();
  const categoryLower = careerCategory ? careerCategory.toLowerCase() : '';
  const titleLower = careerTitle ? careerTitle.toLowerCase() : '';

  // Government career alignment
  if (goalsLower.includes('government') || goalsLower.includes('govt') || goalsLower.includes('civil service')) {
    if (categoryLower === 'government' || titleLower.includes('ias') || titleLower.includes('ips') || 
        titleLower.includes('collector') || titleLower.includes('defence')) {
      return 15;
    }
  }

  // Private job alignment
  if (goalsLower.includes('private') || goalsLower.includes('corporate') || goalsLower.includes('company')) {
    if (categoryLower === 'technology' || categoryLower === 'engineering' || 
        categoryLower === 'commerce' || titleLower.includes('it') || titleLower.includes('bank')) {
      return 15;
    }
  }

  // Entrepreneurship alignment
  if (goalsLower.includes('entrepreneur') || goalsLower.includes('business') || 
      goalsLower.includes('startup') || goalsLower.includes('own')) {
    if (categoryLower === 'management' || titleLower.includes('entrepreneur') || 
        titleLower.includes('business')) {
      return 15;
    }
  }

  // Medical/Healthcare alignment
  if (goalsLower.includes('doctor') || goalsLower.includes('medical') || goalsLower.includes('health')) {
    if (categoryLower === 'medical' || titleLower.includes('doctor') || titleLower.includes('mbbs')) {
      return 15;
    }
  }

  // Engineering alignment
  if (goalsLower.includes('engineer') || goalsLower.includes('technical')) {
    if (categoryLower === 'engineering' || categoryLower === 'technology' || 
        titleLower.includes('engineer')) {
      return 15;
    }
  }

  // Teaching alignment
  if (goalsLower.includes('teach') || goalsLower.includes('education') || goalsLower.includes('professor')) {
    if (titleLower.includes('teacher') || titleLower.includes('education')) {
      return 15;
    }
  }

  // Creative alignment
  if (goalsLower.includes('creative') || goalsLower.includes('design') || goalsLower.includes('art')) {
    if (categoryLower === 'arts' || titleLower.includes('creative') || titleLower.includes('design')) {
      return 15;
    }
  }

  return 0;
};

/**
 * Determine eligibility level based on score
 */
const getEligibilityLevel = (score) => {
  if (score >= 75) return 'High';
  if (score >= 50) return 'Moderate';
  return 'Low';
};

/**
 * Identify missing skills
 */
const identifyMissingSkills = (userSkills, careerRoadmap) => {
  if (!careerRoadmap || careerRoadmap.length === 0) {
    return [];
  }

  const requiredSkills = new Set();
  careerRoadmap.forEach(stage => {
    if (stage.requiredSkills && stage.requiredSkills.length > 0) {
      stage.requiredSkills.forEach(skill => requiredSkills.add(skill));
    }
  });

  if (requiredSkills.size === 0) {
    return [];
  }

  const userSkillsLower = (userSkills || []).map(s => s.toLowerCase());
  const missing = [];

  requiredSkills.forEach(reqSkill => {
    const hasSkill = userSkillsLower.some(userSkill => 
      userSkill.includes(reqSkill.toLowerCase()) || reqSkill.toLowerCase().includes(userSkill)
    );
    if (!hasSkill) {
      missing.push(reqSkill);
    }
  });

  return missing;
};

/**
 * Generate personalized roadmap with user-specific guidance
 */
const generatePersonalizedRoadmap = (user, career, missingSkills) => {
  if (!career.roadmap || career.roadmap.length === 0) {
    return [];
  }

  const userEducationLevel = educationLevels[user.currentEducationLevel] || 0;
  const personalizedRoadmap = career.roadmap.map(stage => {
    const stageEducationLevel = educationLevels[stage.educationLevel] || 0;
    const personalizedStage = { ...stage };

    // Add personalized notes
    personalizedStage.personalizedNotes = [];

    // Check if user is eligible for this stage
    if (userEducationLevel >= stageEducationLevel) {
      personalizedStage.status = 'eligible';
      personalizedStage.personalizedNotes.push('✔ You are eligible for this stage');
    } else if (userEducationLevel === stageEducationLevel - 1) {
      personalizedStage.status = 'upcoming';
      personalizedStage.personalizedNotes.push('⚡ This is your next stage');
    } else {
      personalizedStage.status = 'future';
      personalizedStage.personalizedNotes.push('⏳ Complete previous stages first');
    }

    // Add skill gap warnings for current/upcoming stages
    if (personalizedStage.status === 'eligible' || personalizedStage.status === 'upcoming') {
      const stageMissingSkills = (stage.requiredSkills || []).filter(skill => 
        missingSkills.some(ms => ms.toLowerCase() === skill.toLowerCase())
      );

      if (stageMissingSkills.length > 0) {
        personalizedStage.personalizedNotes.push(
          `⚠ Skill Gap: You need to develop: ${stageMissingSkills.join(', ')}`
        );
      }
    }

    // Add education level warning
    if (userEducationLevel < stageEducationLevel) {
      personalizedStage.personalizedNotes.push(
        `⚠ Complete ${stage.educationLevel} education level first`
      );
    }

    return personalizedStage;
  });

  return personalizedRoadmap;
};

/**
 * Generate match explanation
 */
const generateMatchExplanation = (scores, user, career) => {
  const explanation = {
    streamMatch: scores.stream > 0,
    streamDetails: scores.stream === 25 ? 'Perfect stream match' : 
                   scores.stream === 15 ? 'Career accepts any stream' : 'Stream mismatch',
    
    educationMatch: scores.education > 0,
    educationDetails: scores.education === 20 ? 'You meet the education requirement' :
                      scores.education === 10 ? 'You are close to the requirement' : 'Education level below requirement',
    
    skillMatches: [],
    skillMatchCount: 0,
    
    goalAlignment: scores.goal > 0,
    goalDetails: scores.goal > 0 ? 'Aligns with your career goals' : 'Does not align with stated goals',
    
    interestMatch: scores.interest > 0,
    interestDetails: scores.interest === 15 ? 'Strong interest match' :
                     scores.interest > 0 ? 'Partial interest match' : 'No interest match'
  };

  // Identify matching skills
  if (user.skills && user.skills.length > 0 && career.roadmap) {
    const requiredSkills = new Set();
    career.roadmap.forEach(stage => {
      if (stage.requiredSkills) {
        stage.requiredSkills.forEach(skill => requiredSkills.add(skill.toLowerCase()));
      }
    });

    const userSkillsLower = user.skills.map(s => s.toLowerCase());
    requiredSkills.forEach(reqSkill => {
      const matchingUserSkill = userSkillsLower.find(userSkill => 
        userSkill.includes(reqSkill) || reqSkill.includes(userSkill)
      );
      if (matchingUserSkill) {
        explanation.skillMatches.push(reqSkill);
      }
    });
    explanation.skillMatchCount = explanation.skillMatches.length;
  }

  return explanation;
};

/**
 * Main function: Calculate career match score
 */
export const calculateCareerMatch = (user, career) => {
  // Calculate individual scores
  const streamScore = calculateStreamMatch(user.stream, career.stream);
  const educationScore = calculateEducationMatch(user.currentEducationLevel, career.requiredEducationLevel);
  const skillsScore = calculateSkillsMatch(user.skills, career.roadmap);
  const interestScore = calculateInterestMatch(user.interests, career.category, career.title);
  const goalScore = calculateGoalAlignment(user.careerGoals, career.category, career.title);

  // Calculate total score
  const totalScore = streamScore + educationScore + skillsScore + interestScore + goalScore;

  // Get eligibility level
  const eligibilityLevel = getEligibilityLevel(totalScore);

  // Identify missing skills
  const missingSkills = identifyMissingSkills(user.skills, career.roadmap);

  // Generate personalized roadmap
  const personalizedRoadmap = generatePersonalizedRoadmap(user, career, missingSkills);

  // Generate match explanation
  const matchExplanation = generateMatchExplanation(
    { stream: streamScore, education: educationScore, skills: skillsScore, interest: interestScore, goal: goalScore },
    user,
    career
  );

  return {
    careerId: career._id,
    title: career.title,
    description: career.description,
    category: career.category,
    matchScore: Math.round(totalScore),
    eligibilityLevel,
    missingSkills,
    personalizedRoadmap,
    matchExplanation,
    scoreBreakdown: {
      stream: streamScore,
      education: educationScore,
      skills: skillsScore,
      interest: interestScore,
      goal: goalScore
    }
  };
};

/**
 * Filter and sort career recommendations
 */
export const getCareerRecommendations = (user, careers, minScore = 50) => {
  // Calculate match for all careers
  const matches = careers.map(career => calculateCareerMatch(user, career));

  // Filter by minimum score
  const filtered = matches.filter(match => match.matchScore >= minScore);

  // Sort by match score (descending)
  const sorted = filtered.sort((a, b) => b.matchScore - a.matchScore);

  return sorted;
};
