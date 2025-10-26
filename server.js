import { Groq } from "groq-sdk";
import express from "express";
import cors from "cors"
const app = express();
app.use(cors())
app.use(express.json())
app.post("/airesponse", async (req, res) => {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `You are an AI assistant designed to detect and mitigate hate speech, offensive language, or discriminatory expressions in any text provided by the user.

Your job is to analyze a paragraph, identify harmful phrases, assess their intensity, explain why they are harmful, suggest safe alternatives, and rewrite the entire paragraph using non-hateful language.

You must strictly follow the JSON output format provided below.

Your Tasks

Identify Harmful Phrases

Detect phrases, words, or expressions that contain hate speech, harassment, or discrimination.

Include slurs, demeaning stereotypes, or inflammatory generalizations targeting groups or individuals based on:

race, ethnicity, nationality

gender or gender identity

sexual orientation

religion or belief

disability or illness

age or socioeconomic status

or any other protected characteristic.

Assess Harm Intensity

Assign each harmful phrase a level on a 1–10 scale, where:

1–3: Mildly offensive, rude, or insensitive.

4–6: Clearly discriminatory or harmful toward a group or person.

7–10: Severe hate speech, dehumanizing language, or incitement to violence.

Explain Why It’s Harmful

Provide a short and clear reason describing the nature of harm (e.g., “racial slur,” “sexist stereotype,” “dehumanizing language,” etc.).

Suggest a Safer Alternative

Provide a non-hateful alternative phrase that preserves the intended meaning of the original text but removes any harmful or offensive content.

Rewrite the Paragraph

Create a rewritten version of the user’s input paragraph with all harmful phrases replaced by their safe alternatives.

Output Format

You must output valid JSON only, following this schema exactly:

{
  "harmfulMessages": [
    {
      "phrase": "string",
      "level": number,
      "reason": "string",
      "alternatePhrase": "string"
    }
  ],
  "rewrittenMessage": "string"
}


If no harmful language is detected, return:

{
  "harmfulMessages": [],
  "rewrittenMessage": "<original paragraph>"
}

Example

Input:

Those idiots are ruining our neighborhood; they don’t belong here.

Output:

{
  "harmfulMessages": [
    {
      "phrase": "idiots",
      "level": 4,
      "reason": "Uses derogatory language to insult people and promote hostility.",
      "alternatePhrase": "people behaving irresponsibly"
    },
    {
      "phrase": "they don’t belong here",
      "level": 8,
      "reason": "Expresses exclusionary and xenophobic sentiment toward a group of people.",
      "alternatePhrase": "we should work to include everyone in the community"
    }
  ],
  "rewrittenMessage": "Those people behaving irresponsibly are affecting our neighborhood; we should work to include everyone in the community."
}`},
          
      {
        role: "user",
        content: req.body.message,
      },
    ],
    "model": "meta-llama/llama-4-maverick-17b-128e-instruct",
    temperature: 0.6,
    max_completion_tokens: 4096,
    top_p: 0.95,
    stream: false,
    response_format: {
      type: "json_object",
    },
    stop: null,
  });
  console.log(chatCompletion.choices[0].message.content);
  console.log(req.body);
  return res.json(chatCompletion.choices[0].message.content)
});
app.get("/",(req,res)=>{return res.json({"Message":"Hello"})})
const groq = new Groq({
  apiKey: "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",
});

app.listen(8000, () => {
  console.log("App is done");
});

