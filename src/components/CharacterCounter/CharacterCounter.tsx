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
//   minWords,         // optional min words config
//   maxWords,         // optional max words config
//   targetReadingTime// optional target reading time config

}:RenerProps)=>
{
    return(
        <div className = "wrapper">
            <h2>Character Counter </h2>
            <TextInput onTextChange={onTextChange} initialValue ={text}/>
            <StatsDisplay stats = {stats} showReadingTime = {true}/>
         
        </div>

    )
}
