import { TextInput } from '../TextInput/TextInput';
import { StatsDisplay } from '../StatsDisplay/StatsDisplay';
import type { CharacterCounterProps, TextStats, TextInputProps } from "../../types";

interface RenerProps extends CharacterCounterProps, 
Pick<TextInputProps, "onTextChange">{
    text:string,
    stats: TextStats;
    showReadingTime?: boolean;
}

export const CharacterCounter = ({ 
    text,             // text passed from App
  stats,            // stats passed from App
  onTextChange,     // callback from App
  minWords,         // optional min words config
  maxWords,         // optional max words config
  targetReadingTime// optional target reading time config

}:RenerProps)=>
{
    return(
        <div className = "counter-wrapper">
            {/* <h2>Character Counter </h2> */}
            <TextInput onTextChange={onTextChange} initialValue ={text}/>

              {/* Stats box */}
        <div className="ststs-wrapper">
          <div className= "stats-item">
            <p className="stats-label">Character</p>
            <p className="stats-value">{stats.characterCount}</p>
          </div>
          <div className= "stats-item">
            <p className="stats-label">Words</p>
            <p className="stats-value">{stats.wordCount}</p>
          </div>
           <div className= "stats-item">
            <p className="stats-label">Reading Time</p>
            <p className="stats-value">{stats.readingTime}:00</p>
          </div>
        </div>

        {/* Min | Max | Target */}:""
          <div className= "word-limit">
            {minWords!== undefined &&(
              <span className={ stats.wordCount < minWords ? "danger" : ""}>:
              Min: {minWords}
              </span>
            )}

             {maxWords !== undefined && (
          <span className={stats.wordCount > maxWords ? "danger" : ""}>
            Max: {maxWords}
            </span>
          )}
            
        {targetReadingTime !== undefined && (
            <span
            className={
              stats.readingTime >= targetReadingTime ? "success" : ""
            }
          >
            Target: {targetReadingTime} min
          </span>
        )}
      </div>
    </div>
  );
};

//             <StatsDisplay stats = {stats} showReadingTime = {true}/>

//       <div className="text-sm space-y-1">
        
//         {/* Min words message */}
//         {minWords !== undefined && (
//           <p
//             style={{ color: stats.wordCount < minWords ? "red" : "black" }}
//           >
//             Min Words Required: {minWords}
//           </p>
//         )}

//         {/* Max words message */}
//         {maxWords !== undefined && (
//           <p
//             style={{ color: stats.wordCount > maxWords ? "red" : "black" }}
//           >
//             Max Words Allowed: {maxWords}
//           </p>
//         )}

//         {/* Target reading time message */}
//         {targetReadingTime !== undefined && (
//           <p
//             style={{
//               color:
//                 stats.readingTime >= targetReadingTime ? "green" : "black",
//             }}
//           >
//             Target Reading Time: {targetReadingTime} minutes
//           </p>
//         )}
//       </div>
         
//         </div>

//     )
// }
