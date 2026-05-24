import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({
    apiKey: "AIzaSyBoUywBBchMhkamaIpllMMzD2lPFh8l1PQ",
});
const History = [];
async function Chatting() {
    History.push({
        role: "user",
        parts: [{ text: userProblem }]
    })
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: History
    });
    History.push({
        role: "model",
        parts: [{ text: response.text }]
    })

    console.log(response.text);

}

async function main() {
    const userProblem = readlineSync.question("Ask me anything --->");
   await chatting();
    main();
}
main();
