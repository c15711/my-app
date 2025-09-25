import Detials from "./details";

  type header={
    test:string
  }
  export function Header(prop:header){
    return (
      <>
      <p>{prop.test}</p>
      <Detials text="nooooooooo"/>  
      </>
    )
  }

  export function Names(){
    return <p> hi</p>
  }

  