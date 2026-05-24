import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
//this maintains history by itself
const ai = new GoogleGenAI({
    apiKey: "AIzaSyBoUywBBchMhkamaIpllMMzD2lPFh8l1PQ",
});
const chat = ai.chats.create({
    model: "gemini-2.0-flash",
    history: []
});

async function main() {
    const userProblem = readlineSync.question("Ask me anything --->");
    const response = await chat.sendMessage({
        message: userProblem
    });
    console.log(response.text);
    main();
}
main();
