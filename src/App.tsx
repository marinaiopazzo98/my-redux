import { Counter } from './Counter';
import { Welcome } from './Welcome';
import { useCounter } from './useCounter';
import { Container } from './Container';
import { GithubUsers } from './GithubUser';
import { LanguageContext } from './LanguageContext';
import { ReduxCounter } from './ReduxCounter';

export function App() {
  const [ counter, counterHandlers ] = useCounter();
  const [language, setLanguage] = React.useState("it");

  function handleChangeLanguage(event: React.ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    setLanguage(value);
  }

  return (
    <div>
      <h1 className="title">My Awesome App</h1>
      <select value={language} onChange={handleChangeLanguage}>
        <option value="it">Italian</option>
        <option value="en">English</option>
      </select>

      <LanguageContext.Provider value={language}>
        <Container title="Redux">
          <ReduxCounter />
          </Container>
          
      <Container title="some components"> 
       <Welcome name="Billy " age={40} />
        <Counter />
      </Container>

      <Container title="Github User">
        <GithubUsers username="marinaiopazzo98" />
      </Container>
      </LanguageContext.Provider>

    </div>
  );
}

export default App;