import {Header,Names} from "@/comboands.tsx/header";
import test from "node:test"

 function Home() {

    let tOrF = false;

  return (
    <>
    <div className="ww">
    <p>sta app</p>
    </div>
   {tOrF && <Header test="i am huss" />}
   <Names />
    </>
  )}
  
  export default Home;