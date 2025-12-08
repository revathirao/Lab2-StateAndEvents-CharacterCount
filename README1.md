## Lab- 2 Character Component

## Project Overview

The Character Counter project is a React-based web application that allows users to type text and get real-time statistics about it. It provides the number of characters, words, and estimated reading time. The app also includes configurable limits for minimum and maximum word count and a target reading time. It is built with TypeScript for type safety and reusability of components.

## Features

Real-time Text Statistics: Displays character count, word count, and reading time as the user types.
Word Count Validation: Shows warnings if the word count is below a minimum or exceeds a maximum.
Target Reading Time: Highlights when the estimated reading time meets or exceeds a target.
Reusable Components: TextInput, CharacterCounter, and StatsDisplay components make the app modular and maintainable.
Conditional Styling: Uses dynamic classes to highlight warnings (e.g., red color for out-of-range word count).
Responsive UI: Text area and stats container scale with screen size.

## How It Works

1. User Types in TextInput
   Every keystroke triggers:
   onTextChange(e.target.value)

2. TextInput Sends the New Text UP to App
   This uses the React pattern “Lifting State Up”.
   App updates its state:
   setText(newText);

3. App Recalculates All Stats
   Based on the updated text:
   characterCount
   wordCount
   readingTime

4. App Sends Updated Values DOWN to CharacterCounter
   CharacterCounter receives:
   text
   stats
   onTextChange callback
   minWords / maxWords
   targetReadingTime

5. CharacterCounter Applies Logic
   It checks:
   isWordCountDanger = below minWords OR above maxWords
   isTargetMet = readingTime >= targetReadingTime

6. CharacterCounter Sends Data to StatsDisplay
   StatsDisplay receives:
   character stats
   word stats (+ danger flag)
   reading time

And renders the UI accordingly.

## Workflow Between Components

1. App → CharacterCounter
   App sends:
   text
   stats
   minWords, maxWords
   targetReadingTime
   onTextChange callback

2. CharacterCounter → TextInput
   CharacterCounter passes the callback further down:
   <TextInput
       onTextChange={onTextChange}
       initialValue={text}
       />

3. TextInput → App (UP direction)
   When the user types, TextInput calls:
   onTextChange(newText);

App receives it → updates its state → recalculates stats.

4. CharacterCounter → StatsDisplay (DOWN direction)
   CharacterCounter passes each statistic based on the sections prop:
   characters
   words
   reading
   danger/success styles
   StatsDisplay simply renders what it's told.

## Data Flow:

User Typing
|
TextInput
| (onTextChange)
App (state updated)
| (recalculates stats)
CharacterCounter
| |
TextInput StatsDisplay

## Challenges Faced

Managing State Across Components:
Passing text and stats between TextInput, CharacterCounter, and StatsDisplay components required careful state management to ensure real-time updates.

Conditional Styling for Word Count:
Implementing the “danger” class logic so that the word count turns red when below minimum or above maximum was tricky, especially while integrating it with a reusable StatsDisplay component. At first, the word count stayed red even when typing, but after debugging the helper function isWordCountDanger, I understood that the logic should reflect exactly when the number is out of bounds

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

## Reflection

1. How did you handle state updates when the text changed?

I handled state updates by keeping the text value in the parent component (App).
Whenever the user typed in the TextInput, it triggered a callback (onTextChange) that updated the state.
React automatically re-rendered the components, and the statistics were recalculated based on the new text.

2. What considerations did you make when calculating reading time?

I calculated reading time based on an average reading speed (usually 200 words per minute).
I also formatted the result to two decimals to keep it clean.
I made sure reading time always updated smoothly whenever the word count changed.

3. How did you ensure the UI remained responsive during rapid text input?

The statistics calculations were kept simple and lightweight, only counting characters and words and computing reading time.
Because the operations were fast, the UI remained smooth even when typing quickly.
React’s efficient rendering ensured updates happened seamlessly without any lag.

4. What challenges did you face when implementing the statistics calculations?

Some challenges included:
Handling extra spaces so the word count was accurate.
Making sure the min/max word limits updated correctly.
Displaying validation colors without breaking the layout.

## screenshot

![alt text](image.png)
