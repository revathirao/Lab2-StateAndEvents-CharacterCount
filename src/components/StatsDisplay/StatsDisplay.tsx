import type { StatsDisplayProps } from "../../types/index";

export const StateDisplay =({ stats, showReadingTime}:StatsDisplayProps)=>{
  
  return (
        <div>
            <p><strong>characters:</strong>{stats.characterCount}</p>
            <p><strong>Words:</strong>{stats.wordCount}</p>
            {showReadingTime && (
                <p><strong>showReadingTime:</strong>{stats.readingTime} min</p>
            )}
        </div>
    );
}