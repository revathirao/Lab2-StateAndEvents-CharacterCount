import { TextInput } from "../TextInput/TextInput";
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
}: RenerProps) => {
  return (
    <div className="counter-wrapper">
      {/* <h2>Character Counter </h2> */}
      <TextInput onTextChange={onTextChange} initialValue={text} />

      {/* Stats box */}
      <div className="ststs-wrapper">
        <div className="stats-item">
          <p className="stats-label">Character</p>
          <p className="stats-value">{stats.characterCount}</p>
        </div>
        <div className="stats-item">
          <p className="stats-label">Words</p>
          <p className="stats-value">{stats.wordCount}</p>
        </div>
        <div className="stats-item">
          <p className="stats-label">Reading Time</p>
          <p className="stats-value">{stats.readingTime} min</p>
        </div>
      </div>

      {/* Min | Max | Target */}
      <div className="word-limit">
        {minWords !== undefined && (
          <span className={stats.wordCount < minWords ? "danger" : ""}>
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
            className={stats.readingTime >= targetReadingTime ? "success" : ""}>
            Target: {targetReadingTime}min
          </span>
        )}
      </div>
    </div>
  );
};
