import Layout from "./components/Layout";
import "./App.css";
import { QuizData } from "./hooks/Quiz";
import ResultContexthook from "./hooks/Result";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

function App() {
  return (
    <div className="App">
      <QuizData>
        <ResultContexthook>
          <Layout />
        </ResultContexthook>
      </QuizData>
    </div>
  );
}

export default App;
