# Anonymous Student Survey — "What Do Students Think?"

**Purpose:** optional primary research for the side quest scene.
**Format:** online form (e.g. Google Forms / Microsoft Forms). No names, emails or student IDs. Do not collect IP addresses.
**Time to complete:** about 2 minutes.

## Introduction text (show at the top of the form)

> This short survey is part of a university English presentation about video games and daily life. It is anonymous and voluntary. You can skip any question or stop at any time. There are no right or wrong answers. Results will only be shown as totals.

## Questions

1. **On a typical weekday, how much time do you spend playing video games?**
   - I don't play video games · Less than 1 hour · 1–2 hours · 2–4 hours · More than 4 hours

2. **On a typical weekend day, how much time do you spend playing video games?**
   - I don't play video games · Less than 1 hour · 1–2 hours · 2–4 hours · More than 4 hours

3. **In the last month, how often did gaming make you go to sleep later than you planned?**
   - Never · Rarely · Sometimes · Often · Very often

4. **In the last month, how often did gaming take time you had planned for studying?**
   - Never · Rarely · Sometimes · Often · Very often

5. **Which benefits, if any, do you get from gaming?** *(choose all that apply)*
   - Relaxation · Fun / entertainment · Time with friends · Problem-solving or strategy · Improving English · None · I don't play

6. **When you plan to stop playing, how easy is it to stop on time?**
   - Very easy · Easy · Neither easy nor difficult · Difficult · Very difficult · I don't play

7. **"Gaming is fine as long as it does not replace sleep, study or important responsibilities."**
   - Strongly disagree · Disagree · Neutral · Agree · Strongly agree

8. **What is your age group?** *(optional)*
   - 17 or younger · 18–20 · 21–23 · 24 or older · Prefer not to say

## Ethics and limits

- Ask your instructor whether a classroom survey needs approval at your university.
- Participants under 18 may need parental consent depending on local rules. If unsure, only survey students aged 18+.
- This is a **convenience sample**: it shows what these students think, not what all young people do. It cannot prove cause and effect. Self-reported time is often inaccurate.
- Never invent or "fill in" responses.

## How to show results in the presentation

Open `src/data/survey.ts` and enter real totals, for example:

```ts
export const survey = {
  responses: 42,
  collectedOn: 'December 2026',
  questions: [
    {
      id: 'q1',
      text: 'Weekday gaming time',
      options: [
        { label: "Don't play", count: 0 },
        { label: '< 1 hour', count: 0 },
        // ...enter the real counts
      ],
    },
  ],
};
```

The scene shows up to four questions as bar charts with counts and percentages, plus *n* and the limitations note. Until `responses` is greater than 0, it shows: "Survey results have not yet been collected." Rebuild (`npm run build` and `npm run build:single`) after editing.
