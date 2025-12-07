// import { TextInput } from "../TextInput/TextInput";
// import { StatsDisplay } from "../StatsDisplay/StatsDisplay";
// import type {
//    CharacterCounterProps,
//    TextStats,
//    TextInputProps,
// } from "../../types";

// interface RenerProps
//    extends CharacterCounterProps,
//       Pick<TextInputProps, "onTextChange"> {
//    text: string;
//    stats: TextStats;
//    showReadingTime?: boolean;
// }

// function formatReadingTime(readingTime: number) {
//    const minutes = Math.floor(readingTime);
//    const seconds = Math.floor((readingTime * 60) % 60);
//    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
// }

// export const CharacterCounter = ({
//    text, // text passed from App
//    stats, // stats passed from App
//    onTextChange, // callback from App
//    minWords, //  min words config
//    maxWords, //  max words config
//    targetReadingTime, // target reading time config
// }: RenerProps) => {
//    // Helper function to determine if the word count should be in danger color
//    const isWordCountDanger =
//       (minWords !== undefined && stats.wordCount < minWords) ||
//       (maxWords !== undefined && stats.wordCount > maxWords);

//    return (
//       <div className="counter-wrapper">
//          <TextInput onTextChange={onTextChange} initialValue={text} />

//          {/* Stats box */}
//          <div className="stats-wrapper">
//             <div className="stats-item">
//                <p className="stats-label">Characters</p>
//                <p className="stats-value">{stats.characterCount}</p>
//             </div>

//             <div className="stats-item">
//                <p className="stats-label">Words</p>
//                <p
//                   className={`stats-value ${
//                      isWordCountDanger ? "danger" : ""
//                   }`}>
//                   {stats.wordCount}
//                </p>

//                {/* Min | Max | Target */}
//                <div className="word-limit">
//                   {minWords !== undefined && (
//                      <span
//                         className={stats.wordCount < minWords ? "danger" : ""}>
//                         Min: {minWords}
//                      </span>
//                   )}

//                   {maxWords !== undefined && (
//                      <span
//                         className={stats.wordCount > maxWords ? "danger" : ""}>
//                         Max: {maxWords}
//                      </span>
//                   )}

//                   {targetReadingTime !== undefined && (
//                      <span
//                         className={
//                            stats.readingTime >= targetReadingTime
//                               ? "success"
//                               : ""
//                         }>
//                         Target: {targetReadingTime}min
//                      </span>
//                   )}
//                </div>
//             </div>
//             <div className="stats-item">
//                <p className="stats-label">Reading Time</p>
//                <p className="stats-value">
//                   {formatReadingTime(stats.readingTime)}
//                </p>
//             </div>
//          </div>
//       </div>
//    );
// };

import { TextInput } from "../TextInput/TextInput";
import { StatsDisplay } from "../StatsDisplay/StatsDisplay";
import type {
   CharacterCounterProps,
   TextStats,
   TextInputProps,
} from "../../types";

interface RenerProps
   extends CharacterCounterProps,
      Pick<TextInputProps, "onTextChange"> {
   text: string;
   stats: TextStats;
   showReadingTime?: boolean;
}

export const CharacterCounter = ({
   text, // text passed from App
   stats, // stats passed from App
   onTextChange, // callback from App
   minWords, //  min words config
   maxWords, //  max words config
   targetReadingTime, // target reading time config
   showReadingTime = true,
}: RenerProps) => {
   // Helper function to determine if the word count should be in danger color
   const isWordCountDanger =
      (minWords !== undefined && stats.wordCount < minWords) ||
      (maxWords !== undefined && stats.wordCount > maxWords);

   return (
      <div className="counter-wrapper">
         {/* Text input */}
         <TextInput onTextChange={onTextChange} initialValue={text} />

         {/* Stats box */}
         <div className="stats-wrapper">
            {/* Characters */}
            <StatsDisplay stats={stats} sections="characters" />

            {/* Words */}

            <div>
               <StatsDisplay stats={stats} sections="words" />
               <p
                  className={`stats-value ${
                     isWordCountDanger ? "danger" : ""
                  }`}>
                  {stats.wordCount}
               </p>

               {/* Min | Max | Target */}
               <div className="word-limit">
                  {minWords !== undefined && (
                     <span
                        className={stats.wordCount < minWords ? "danger" : ""}>
                        Min: {minWords}
                     </span>
                  )}

                  {maxWords !== undefined && (
                     <span
                        className={stats.wordCount > maxWords ? "danger" : ""}>
                        Max: {maxWords}
                     </span>
                  )}

                  {targetReadingTime !== undefined && (
                     <span
                        className={
                           stats.readingTime >= targetReadingTime
                              ? "success"
                              : ""
                        }>
                        Target: {targetReadingTime}min
                     </span>
                  )}
               </div>
            </div>

            {/* Reading time */}
            <StatsDisplay
               stats={stats}
               sections="reading"
               showReadingTime={showReadingTime}
            />
         </div>
      </div>
   );
};
