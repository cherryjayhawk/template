"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { useChat } from "@ai-sdk/react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useChatStore } from "@/store/chat";
import {
    loadPersistedMessages,
    usePersistMessages,
} from "@/hooks/use-persist-messages";

export function Chatbot() {
    const { isOpen, toggle } = useChatStore();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [input, setInput] = useState("");

    // Load persisted messages once on mount
    const initialMessages = useMemo(() => loadPersistedMessages(), []);

    const { messages, status, sendMessage } = useChat({
        messages: initialMessages,
    });

    // Persist messages to localStorage (debounced, with 7-day TTL)
    usePersistMessages(messages);

    const isLoading = status === "streaming" || status === "submitted";

    // Auto-scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        sendMessage({ text: input });
        setInput("");
    };

    return (
        <>
            {/* Floating Action Button */}
            <motion.div
                className="fixed bottom-6 right-6 z-50"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
            >
                <Button
                    id="chatbot-toggle"
                    onClick={toggle}
                    size="icon-lg"
                    className={cn(
                        "rounded-full shadow-lg transition-all duration-300",
                        "bg-gradient-to-br from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500",
                        "hover:shadow-xl hover:shadow-violet-500/25 cursor-pointer",
                        isOpen && "rotate-90"
                    )}
                >
                    <AnimatePresence mode="wait" initial={false}>
                        {isOpen ? (
                            <motion.div
                                key="close"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                            >
                                <X className="size-5" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="open"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                            >
                                <MessageCircle className="size-5" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Button>
            </motion.div>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed bottom-20 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)]"
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                        <Card
                            id="chatbot-window"
                            className="flex h-[500px] flex-col gap-0 overflow-hidden border-border/50 py-0 shadow-2xl shadow-black/20 backdrop-blur-sm"
                        >
                            {/* Header */}
                            <CardHeader className="border-b bg-gradient-to-r from-violet-600/10 to-indigo-600/10 px-4 py-3">
                                <div className="flex items-center gap-2">
                                    <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600">
                                        <Bot className="size-4 text-white" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-sm font-semibold">
                                            Assistant
                                        </CardTitle>
                                        <p className="text-xs text-muted-foreground">
                                            {isLoading ? "Typing..." : "Ask me anything"}
                                        </p>
                                    </div>
                                </div>
                            </CardHeader>

                            {/* Messages */}
                            <CardContent className="flex-1 overflow-y-auto px-4 py-3">
                                {messages.length === 0 ? (
                                    <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                                        <div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-600/20 to-indigo-600/20">
                                            <MessageCircle className="size-6 text-violet-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">
                                                How can I help you?
                                            </p>
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Ask me about navigating the app or getting things done.
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {messages.map((message) => (
                                            <motion.div
                                                key={message.id}
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className={cn(
                                                    "flex gap-2",
                                                    message.role === "user"
                                                        ? "flex-row-reverse"
                                                        : "flex-row"
                                                )}
                                            >
                                                <div
                                                    className={cn(
                                                        "flex size-7 shrink-0 items-center justify-center rounded-full",
                                                        message.role === "user"
                                                            ? "bg-primary"
                                                            : "bg-gradient-to-br from-violet-600 to-indigo-600"
                                                    )}
                                                >
                                                    {message.role === "user" ? (
                                                        <User className="size-3.5 text-primary-foreground" />
                                                    ) : (
                                                        <Bot className="size-3.5 text-white" />
                                                    )}
                                                </div>
                                                <div
                                                    className={cn(
                                                        "max-w-[75%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                                                        message.role === "user"
                                                            ? "bg-primary text-primary-foreground"
                                                            : "bg-muted text-foreground"
                                                    )}
                                                >
                                                    {message.parts.map((part, i) => {
                                                        if (part.type === "text") {
                                                            return (
                                                                <span key={`${message.id}-${i}`}>
                                                                    {part.text}
                                                                </span>
                                                            );
                                                        }
                                                        return null;
                                                    })}
                                                </div>
                                            </motion.div>
                                        ))}
                                        {isLoading &&
                                            messages[messages.length - 1]?.role === "user" && (
                                                <motion.div
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="flex gap-2"
                                                >
                                                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600">
                                                        <Bot className="size-3.5 text-white" />
                                                    </div>
                                                    <div className="flex items-center gap-1 rounded-2xl bg-muted px-3 py-2">
                                                        <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
                                                        <span className="text-xs text-muted-foreground">
                                                            Thinking...
                                                        </span>
                                                    </div>
                                                </motion.div>
                                            )}
                                        <div ref={messagesEndRef} />
                                    </div>
                                )}
                            </CardContent>

                            {/* Input */}
                            <CardFooter className="border-t px-3 py-3">
                                <form
                                    onSubmit={handleSubmit}
                                    className="flex w-full items-center gap-2"
                                >
                                    <Input
                                        ref={inputRef}
                                        id="chatbot-input"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Type a message..."
                                        className="flex-1 rounded-full border-border/50 bg-muted/50 px-4 text-sm focus-visible:ring-violet-500/50"
                                        disabled={isLoading}
                                        autoComplete="off"
                                    />
                                    <Button
                                        id="chatbot-send"
                                        type="submit"
                                        size="icon"
                                        disabled={!input.trim() || isLoading}
                                        className="shrink-0 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50"
                                    >
                                        <Send className="size-4" />
                                    </Button>
                                </form>
                            </CardFooter>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
