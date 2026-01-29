
import { GoogleGenAI, Type } from "@google/genai";
import { VocabularyEntry, Exercise } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateExercise(selectedVocab: VocabularyEntry[]): Promise<Exercise> {
  const vocabListString = selectedVocab
    .map(v => `${v.latin} (${v.meaning}, forms: ${v.forms})`)
    .join(", ");

  const prompt = `Du bist ein Lateinlehrer für das Gymnasium (7. Klasse). 
Erstelle EINEN Übungssatz auf Latein, der genau EINES oder ZWEI Wörter aus dieser Liste verwendet: [${vocabListString}].
WICHTIG: Der Satz MUSS ein PPP (Participium Perfecti Passivi) enthalten (entweder als Attribut oder Teil des Passivs/Perfekt Passivs).
Der Satz sollte für einen 13-jährigen Schüler verständlich sein.

Die Antwort muss im JSON-Format vorliegen:
- latinSentence: Der lateinische Satz.
- germanTranslation: Die deutsche Übersetzung.
- pppWord: Das im Satz vorkommende PPP-Wort (z.B. "condita" oder "rectus").
- explanation: Eine kurze, einfache Erklärung zur Bildung dieses speziellen PPPs und seiner Funktion im Satz.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            latinSentence: { type: Type.STRING },
            germanTranslation: { type: Type.STRING },
            pppWord: { type: Type.STRING },
            explanation: { type: Type.STRING },
          },
          required: ["latinSentence", "germanTranslation", "pppWord", "explanation"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result as Exercise;
  } catch (error) {
    console.error("Error generating exercise:", error);
    throw error;
  }
}
