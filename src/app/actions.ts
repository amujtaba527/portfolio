'use server';

import { createChatSession } from '../services/geminiService';

export async function sendMessageAction(history: { role: 'user' | 'model', text: string }[], message: string) {
    try {
        // Convert history to SDK format
        const chatHistory = history.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.text }]
        }));

        const chat = createChatSession(chatHistory);

        if (!chat) {
            return { error: "Service unavailable (API Key missing)." };
        }

        const result = await chat.sendMessage({ message: message });
        // Based on user's original code, result has a text property directly or we need to check the type.
        // The user's code had: const result: GenerateContentResponse = ...; responseText = result.text;
        // So let's try that.

        const text = result.text || "No response text";

        return { text };
    } catch (error) {
        console.error("Error in sendMessageAction:", error);
        return { error: "Failed to process message." };
    }
}
