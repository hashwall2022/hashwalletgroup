import React from 'react';
import { Index } from './router';
import { Provider } from './store';
function App(): React.JSX.Element {
  
  return <Provider>
    <Index />
  </Provider>
}

export default App;
