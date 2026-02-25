import { createContext, useState } from 'react';
import './App.css'
import ChildA from './components/ChildA';
const UserContext = createContext();
function App() {
  //Step 1
  
  //step2
  // wrap all the child inside a provider
  //step3 :pass value
  //step 4 consumer ka andar jake consume krlo

  const [user, setUser] = useState({ name: "goyal" });
  
  return (
   <div>
     <UserContext.Provider value={user}>
        <ChildA />
      </UserContext.Provider>
   </div>
  )
}

export default App;
export { UserContext };
