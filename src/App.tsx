import { useState } from "react";
import { CharacterCounter } from "./components/CharacterCounter/CharacterCounter";
import type { TextStats } from "./types";
import "./App.css";

// Assuming an average of 200 words per minute
const wordsPerMinute = 200;

function App() {
   const [text, setText] = useState("");

   const handleChangeOfText = (newText: string) => {
      setText(newText);
   };

   const stats: TextStats = {
      characterCount: text.length,
      wordCount: text.trim() === "" ? 0 : text.trim().split(/\s+/).length,
      readingTime:
         text.trim() === ""
            ? 0
            : Number(
                 (text.trim().split(/\s+/).length / wordsPerMinute).toFixed(2)
              ),
   };
   return (
      <div className="container">
         {/* <p>Start typing your content here</p> */}
         <CharacterCounter
            text={text}
            stats={stats}
            onTextChange={handleChangeOfText}
            minWords={25}
            maxWords={100}
            targetReadingTime={2}
         />
      </div>
   );
}

export default App;
