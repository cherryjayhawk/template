## ADDED Requirements

### Requirement: Global Chatbot Toggling
The system SHALL provide a globally accessible toggle to open and close the floating AI chatbot window, and this state SHALL persist across navigation within the application.

#### Scenario: User opens chatbot
- **WHEN** the user clicks the chatbot toggle button in the bottom right corner of the screen
- **THEN** the chatbot window smoothly animates into view
- **AND** the toggle state is updated in the global client store

#### Scenario: User navigates while chatbot is open
- **WHEN** the user is viewing the open chatbot and navigates to another page in the app
- **THEN** the chatbot window remains open and its conversation history remains visible

### Requirement: AI Chat Streaming
The system SHALL stream conversational text responses back to the client from the AI model in real-time.

#### Scenario: User sends a message
- **WHEN** the user types a message in the chatbot input and submits it
- **THEN** an API request is sent to the chat endpoint
- **AND** the AI's response is streamed back character-by-character or chunk-by-chunk into the chat message view

### Requirement: Chatbot UI Components
The system SHALL present the chatbot UI using interactive components such as an input field for messages, a scrollable area for chat history, and clearly distinguishable message bubbles for the user and the AI.

#### Scenario: Chat window auto-scrolls
- **WHEN** new messages are added or streamed into the conversation that exceed the visible area
- **THEN** the chat history view automatically scrolls to the bottom so the newest text is always visible
