import { LanguageContext } from "./LanguageContext";
import { useContext } from "react";

export type WelcomeProps = {
  name: string;
  age: number;
};

export function Welcome({ name = "You", age = 42 }: WelcomeProps) {
  const language= useContext(LanguageContext) as "it" | "en";

  return (
    <div>
      <h2>{Translations[language]["Welcome"]}, {name}!</h2>
      <p>{Translations[language]["age"]}</p>
    </div>
  );
}

const Translations = {
  en: {
    welcome: "Welcome",
    age: "You are {age} years old."
  },
  it: {
    welcome: "Benvenuto",
    age: "Hai {age} anni."
  }
};



