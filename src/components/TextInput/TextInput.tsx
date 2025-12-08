import React from "react";
import type { TextInputProps } from "../../types/index";

export const TextInput: React.FC<TextInputProps> = ({
   onTextChange,
   placeholder = "Start typing your content here...",
   initialValue = "",
}) => {
   return (
      <div className="w-full">
         <textarea
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder={placeholder}
            defaultValue={initialValue}
            onChange={(e) => onTextChange(e.target.value)}
            rows={6}
            aria-label="Text input area"
            aria-live="polite"
         />
      </div>
   );
};
