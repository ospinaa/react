import { Card } from './components/Card';
import './App.css';

const App = () => {
  return (
    <div>
      <Card
        title="Card Title"
        description="This is a description of the card."
        button="Click Me"
      />
      <Card
        title="Another Card"
        description="This is another card with different content."
        button="Another Button"
      />
      <Card
        title="Third Card"
        description="This is a third card with yet more different content."
        button="Third Button"
      />
    </div>
  );
};

export default App;