import type { StatsDisplayProps } from "../../types/index";

interface StatsDisplayPropsWithSection extends StatsDisplayProps {
   sections?: "characters" | "words" | "reading";
   showReadingTime?: boolean;
   isDanger?: boolean;
}

function formatReadingTime(readingTime: number) {
   const minutes = Math.floor(readingTime);
   const seconds = Math.floor((readingTime * 60) % 60);
   return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

export const StatsDisplay = ({
   stats,
   showReadingTime,
   sections,
   isDanger = false, // default false
}: StatsDisplayPropsWithSection) => {
   if (sections === "characters") {
      return (
         <div className="stats-item">
            <p className="stats-label">Characters</p>
            <p className="stats-value">{stats.characterCount}</p>
         </div>
      );
   }

   if (sections === "words") {
      return (
         <div className="stats-item">
            <p className="stats-label">Words</p>
            {/* <p className="stats-value">{stats.wordCount}</p> */}
            <p className={`stats-value ${isDanger ? "danger" : ""}`}>
               {stats.wordCount}
            </p>
         </div>
      );
   }

   if (sections === "reading" && showReadingTime) {
      return (
         <div className="stats-item">
            <p className="stats-label">Reading Time</p>
            <p className="stats-value">
               {formatReadingTime(stats.readingTime)}
            </p>
         </div>
      );
   }
   return null;
};
