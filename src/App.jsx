import DummyCards from "./components/CardsUsingFunctionProps/DummyCards";
import FooterData from "./components/FooterData";
import { foodCards,productCards,footerData  } from "./data";
/*const App=(props)=>{
  return <>
  <h1>Welcome to function props</h1>
  <p>
    My name is <strong>{props.ename}</strong>&nbsp
    and salary is<strong>{props.esalary}</strong>
  </p>
  </>
}
export default App;*/


// const App=({ename,esalary,edes="Software Developer"})=>{
//   return <>
//   <h1>Welcome to function props</h1>
//   <p id="paragraph">
//     My name is <strong>{ename}</strong> &nbsp;
//     and salary is <strong>{esalary}</strong>&nbsp;
//     {/* defult props */}
//     and Designation is <strong>{edes}</strong>
//   </p>
//   </>
// }
// export default App;

// const App=()=>{
//   return <div className="container">
//     {
//      foodCards.map(movie=>{return <DummyCards img={movie.imgSrc} title={movie.title} price={movie.price} cate={movie.isVeg?"🟢":"🔴"}/>})
//     }
//   </div>
// }

const App=()=>{
  return<div id="footer_container" style={{width:"80vw",display:"flex",flexWrap:"wrap",justifyContent:"space-evenly"}}>
     
      <h1>{footerData.title}</h1>
      {
       footerData.sections.map(footer=>{return <FooterData heading={footer.heading} src={footer.links}/>})
     }
  </div>
}
export default App;