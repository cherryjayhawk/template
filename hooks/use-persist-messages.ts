import { useCallback, useEffect, useRef } from "react";
import type { UIMessage } from "ai";

const STORAGE_KEY = "chatbot-messages";
const TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

interface StoredMessage {
    message: UIMessage;
    storedAt: number; // timestamp when this message was saved
}

/**
 * Load persisted messages from localStorage, filtering out any older than 7 days.
 */
export function loadPersistedMessages(): UIMessage[] {
    if (typeof window === "undefined") return [];

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        const stored: StoredMessage[] = JSON.parse(raw);
        const now = Date.now();

        // Filter out expired messages
        const valid = stored.filter((entry) => now - entry.storedAt < TTL_MS);

        // Clean up expired entries from storage
        if (valid.length !== stored.length) {
            if (valid.length === 0) {
                localStorage.removeItem(STORAGE_KEY);
            } else {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
            }
        }

        return valid.map((entry) => entry.message);
    } catch {
        localStorage.removeItem(STORAGE_KEY);
        return [];
    }
}

/**
 * Save messages to localStorage with per-message timestamps.
 * New messages (not already stored) get the current timestamp.
 * Existing messages keep their original timestamp.
 */
function saveMessages(messages: UIMessage[]) {
    if (typeof window === "undefined") return;

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const existingMap = new Map<string, number>();

        if (raw) {
            const stored: StoredMessage[] = JSON.parse(raw);
            for (const entry of stored) {
                existingMap.set(entry.message.id, entry.storedAt);
            }
        }

        const now = Date.now();
        const toStore: StoredMessage[] = messages.map((message) => ({
            message,
            storedAt: existingMap.get(message.id) ?? now,
        }));

        localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch {
        // Storage full or unavailable — silently fail
    }
}

/**
 * Hook that persists chat messages to localStorage.
 * Call this with the current messages array from useChat.
 * It saves whenever messages change (debounced to avoid thrashing during streaming).
 */
export function usePersistMessages(messages: UIMessage[]) {
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const persist = useCallback((msgs: UIMessage[]) => {
        // Only persist complete messages (skip empty / in-progress streaming)
        const completeMsgs = msgs.filter(
            (m) => m.parts && m.parts.length > 0
        );
        if (completeMsgs.length > 0) {
            saveMessages(completeMsgs);
        }
    }, []);

    useEffect(() => {
        if (messages.length === 0) return;

        // Debounce saves: wait 500ms after the last message change
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => persist(messages), 500);

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, [messages, persist]);
}
