import { Header, Names } from "@/comboands.tsx/header";

 function Home() {

    let tOrF = false;

  return (
    <>
    <div>
    <p>sta app</p>
    </div>
   {tOrF && <Header test="meaoo" />}
   <Names />
    </>
  )}
  
  export default Home;