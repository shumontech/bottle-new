import { Suspense } from 'react';
import './App.css'
import Bottles from './Components/Bottles/Bottles'



const bottlePromise=fetch("./bottle.json")
.then(res=>res.json())
function App() {
 
  return (
    <>
      <h1>Buy Awesome Water Bottles</h1>
      <Suspense fallback={<h1>bottles are coming........</h1>}>
         <Bottles bottlePromise={bottlePromise}></Bottles>
      </Suspense>
     
    </>
  );
}

export default App;