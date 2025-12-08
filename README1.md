                   Lab 2 CharacterCount

Project Overview

## The Character Counter project is a React-based web application that allows users to type text and get real-time statistics about it. It provides the number of characters, words, and estimated reading time. The app also includes configurable limits for minimum and maximum word count and a target reading time. It is built with TypeScript for type safety and reusability of components.

Features

Real-time Text Statistics: Displays character count, word count, and reading time as the user types.
Word Count Validation: Shows warnings if the word count is below a minimum or exceeds a maximum.
Target Reading Time: Highlights when the estimated reading time meets or exceeds a target.
Reusable Components: TextInput, CharacterCounter, and StatsDisplay components make the app modular and maintainable.
Conditional Styling: Uses dynamic classes to highlight warnings (e.g., red color for out-of-range word count).
Responsive UI: Text area and stats container scale with screen size.

---

How It Works

User Input: Users type into the TextInput component.

State Management: The parent component (CharacterCounter) manages the text state and calculates statistics:

Character Count – Number of characters in the text.

Word Count – Number of words in the text.

Reading Time – Estimated reading time based on average words per minute.

Display Stats: The StatsDisplay component shows each statistic individually (characters, words, reading). Conditional styles are applied based on limits and target reading time.

Validation Indicators: Min/Max word limits and target reading time are displayed below the word count with proper color coding (red for danger, green for target achieved).

Workflow Between Components

Parent Component: CharacterCounter

Holds the main state (text) and computes stats (characterCount, wordCount, readingTime).

Passes props to child components (TextInput and StatsDisplay).

Determines conditional styling like isWordCountDanger.

Child Components:

TextInput

Receives onTextChange callback to update text in the parent.

Triggers real-time updates as the user types.

StatsDisplay

Receives stats and optional sections prop to display specific sections (characters, words, reading).

Applies conditional classes (danger, success) based on limits.

Data Flow:
TextInput (user types) → onTextChange → CharacterCounter updates text → calculates stats → passes stats to StatsDisplay → UI updates dynamically

Challenges Faced

Managing State Across Components:
Passing text and stats between TextInput, CharacterCounter, and StatsDisplay components required careful state management to ensure real-time updates.

Conditional Styling for Word Count:
Implementing the “danger” class logic so that the word count turns red when below minimum or above maximum was tricky, especially while integrating it with a reusable StatsDisplay component.

Formatting Reading Time:
Calculating reading time in minutes:seconds format and updating it dynamically as the user types needed a helper function and proper rounding.

Integrating Min/Max/Target Indicators:
Displaying Min, Max, and Target values below the word count, while keeping them styled correctly and responsive, required thoughtful structuring of the JSX.

Avoiding Duplicate Rendering:
While trying to use the StatsDisplay component for all stats, there was a challenge of not rendering duplicate values (like characters or words) on the UI.

TypeScript Interface Management:
Extending interfaces (StatsDisplayProps and CharacterCounterProps) and handling optional props like showReadingTime and isDanger correctly required attention to prevent type errors.

CSS Styling & Layout:
Ensuring the textarea, stats container, and min/max/target indicators were responsive and visually consistent across different screen widths was a challenge.

Reflection
Here’s a reflection you can use:

Initially, I struggled with dynamically updating the word count and reading time in real time while keeping the UI responsive. I also found it tricky to format the reading time as minutes and seconds (0:00) because the calculation involved decimals.

Another challenge was managing the Min/Max validation and danger colors. At first, the word count stayed red even when typing, but after debugging the helper function isWordCountDanger, I understood that the logic should reflect exactly when the number is out of bounds.

I learned how to use React state and props effectively to manage a controlled component, how to separate UI (TextInput) from logic (CharacterCounter), and how to style components to align correctly using flexbox.

If I were to improve this project further, I would add accessibility features like aria-label for the textarea and maybe animate the reading time changes. I might also make the StatsDisplay fully reusable for other types of text input.
