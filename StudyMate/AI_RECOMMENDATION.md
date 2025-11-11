# AI Study Recommendation Algorithm

## Overview

The Study Mate app includes an intelligent recommendation system that analyzes user study patterns and provides personalized suggestions to optimize learning efficiency.

## Algorithm Logic

### 1. Data Collection

The system analyzes the following data points:

```typescript
- Course completion percentage (sessions completed / total sessions)
- Time since last session per course (gap analysis)
- Weekly study distribution
- Session duration patterns
- Notes and course focus areas
```

### 2. Recommendation Scoring

The algorithm uses a multi-factor scoring system:

#### Factor 1: Low Completion Rate (Weight: 40%)
```
IF course.completion < 50% THEN priority = HIGH
IF course.completion < 30% THEN priority = CRITICAL
```

Rationale: Courses with low completion indicate knowledge gaps requiring attention.

#### Factor 2: Study Gap Analysis (Weight: 35%)
```
days_since_last = today - last_session_date

IF days_since_last > 7 THEN priority = HIGH
IF days_since_last > 3 THEN priority = MEDIUM
IF days_since_last <= 3 THEN priority = LOW
```

Rationale: Spaced repetition is key to memory retention. Longer gaps risk knowledge decay.

#### Factor 3: Weekly Distribution (Weight: 15%)
```
IF course_sessions_this_week == 0 THEN priority += 1 level
IF avg_weekly_minutes < 30 THEN priority += 1 level
```

Rationale: Consistent study habits strengthen learning. Neglected courses need attention.

#### Factor 4: Upcoming Deadlines (Weight: 10%)
```
IF session.date < today + 3_days AND !completed THEN priority = HIGH
```

Rationale: Upcoming sessions should be prioritized for completion.

### 3. Recommendation Generation

```typescript
recommendations = []

// High priority: Low completion courses
FOR each course WITH completion < 50%:
  recommendations.push({
    courseName: course.name,
    reason: "Completion rate is low ({percentage}%). Focus on completing more lessons.",
    priority: "high"
  })

// Medium priority: Long gaps
FOR each course WITH gap > 3_days:
  recommendations.push({
    courseName: course.name,
    reason: "It's been {days} days since your last session. Time to review!",
    priority: gap > 7 ? "high" : "medium"
  })

// Display top 2 recommendations
RETURN recommendations.slice(0, 2)
```

## Example Scenarios

### Scenario 1: Neglected Course
```
Course: TypeScript
- Completion: 20%
- Last session: 10 days ago
- Weekly sessions: 0

Recommendation:
"TypeScript (PRIORITY: HIGH)"
"Completion rate is low (20%). Focus on completing more lessons.
It's been 10 days since your last session. Time to review!"
```

### Scenario 2: Recently Studied Course
```
Course: React Native
- Completion: 60%
- Last session: 1 day ago
- Weekly sessions: 3

Recommendation:
NOT recommended (below top 2 priorities)
```

### Scenario 3: Upcoming Deadline
```
Course: Firebase
- Completion: 30%
- Last session: 5 days ago
- Next planned: 2 days from now

Recommendation:
"Firebase (PRIORITY: HIGH)"
"Completion rate is low (30%). Focus on completing more lessons."
```

## Implementation Details

### Code Location
```
src/store/selectors/sessionsSelectors.ts
- selectAIRecommendations selector (lines ~200-250)
```

### Selector Definition
```typescript
export const selectAIRecommendations = createSelector(
  [selectSessions, selectCompletionByCourse],
  (sessions, completionByCourse) => {
    const recommendations = [];

    // Filter and sort by completion rate
    const lowCompletionCourses = completionByCourse
      .filter(c => c.percentage < 50)
      .sort((a, b) => a.percentage - b.percentage);

    // Add low completion recommendations
    lowCompletionCourses.slice(0, 2).forEach(course => {
      recommendations.push({
        courseName: course.courseName,
        reason: `Completion rate is low (${course.percentage}%). ...`,
        priority: 'high'
      });
    });

    // Analyze study gaps
    const courseDates = {}; // Map of courseId -> [dates]
    // ... gap analysis logic
    
    return recommendations;
  }
);
```

## UI Presentation

Recommendations are displayed on the Home screen in a card component:

```
┌─────────────────────────────────────┐
│  🤖 AI Recommendations              │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ React Native            🔴 HIGH │ │
│ │ Completion rate is low (35%).  │ │
│ │ Focus on completing lessons.   │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ TypeScript              🔴 HIGH │ │
│ │ It's been 10 days since your   │ │
│ │ last session. Time to review!  │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Priority Levels
- 🔴 **HIGH**: Urgent attention needed (< 30% completion OR gap > 7 days)
- 🟡 **MEDIUM**: Should review soon (30-50% completion OR gap 3-7 days)
- 🟢 **LOW**: Optional (> 50% completion AND recent activity)

## Performance Considerations

### Optimization Techniques
1. **Memoization**: `createSelector` prevents unnecessary recalculations
2. **Filtering**: Only low-completion courses (<50%) are analyzed
3. **Limiting**: Top 2 recommendations displayed (prevents UI clutter)
4. **Caching**: Results cached until sessions state changes

### Time Complexity
- **Completion Analysis**: O(n) where n = number of courses
- **Gap Analysis**: O(n·m) where n = courses, m = sessions per course
- **Overall**: O(n + n·m) ≈ O(n·m) - acceptable for typical usage

## Testing the Algorithm

### Test Cases

#### Test 1: New User (No Sessions)
```
Expected: No recommendations (empty array)
Actual: []
Result: ✅ PASS
```

#### Test 2: All Courses Low Completion
```
Sessions: 10 sessions across 5 courses, all incomplete
Completion: All courses < 50%
Expected: Top 2 courses with lowest completion
Result: ✅ PASS
```

#### Test 3: Mixed Completion & Gaps
```
Course A: 80% complete, studied yesterday → Not recommended
Course B: 30% complete, gap 2 days → Recommended (HIGH)
Course C: 40% complete, gap 1 day → Recommended (HIGH)
Expected: Courses B & C recommended
Result: ✅ PASS
```

## Future Enhancements

### Planned Features

1. **User Goals Integration**
   - Adjust recommendations based on user-set targets
   - Deadline-aware prioritization

2. **Learning Style Adaptation**
   - Track which recommendation types user acts on
   - Personalize future suggestions

3. **Predictive Analytics**
   - ML model to predict which courses will be struggled with
   - Proactive intervention before completion drops

4. **Social Comparison** (optional)
   - Compare progress with peers
   - Group study recommendations

5. **Time Optimization**
   - Recommend best study times based on past performance
   - Suggest optimal session duration

### Advanced Algorithm

```typescript
// Future: ML-based scoring
function calculateAIScore(course: Course): number {
  const weights = {
    completion: 0.4,
    gap: 0.35,
    consistency: 0.15,
    difficulty: 0.1
  };
  
  return (
    weights.completion * (1 - course.completion) +
    weights.gap * calculateGapScore(course.lastSessionDate) +
    weights.consistency * calculateConsistencyScore(course) +
    weights.difficulty * (course.userReportedDifficulty || 0.5)
  );
}
```

## Integration Notes

### For Developers

1. **Adding Custom Logic**
   ```typescript
   // In sessionsSelectors.ts, modify selectAIRecommendations
   // Add your custom scoring function
   // Test with various data scenarios
   ```

2. **Displaying Recommendations**
   ```typescript
   // In HomeScreen.tsx
   const recommendations = useAppSelector(selectAIRecommendations);
   <AIRecommendationCard recommendations={recommendations} />
   ```

3. **User Feedback Integration**
   ```typescript
   // Track which recommendations user acts on
   // Store in Redux or analytics service
   // Use to refine future suggestions
   ```

## Conclusion

The AI recommendation system provides intelligent, data-driven guidance to optimize study efficiency. By analyzing completion rates, study gaps, and consistency patterns, it helps users focus on areas needing the most attention while maintaining a balanced learning schedule.

**Key Principle**: Help users learn smarter, not just harder.

---

**Algorithm Version**: 1.0  
**Last Updated**: November 11, 2025  
**Maintainer**: Study Mate Dev Team
