import Header from "./components/Header/Header";
import "./App.css";
import { data } from "./data/data";
import Cart from "./components/cart/Cart";
import { useContext, useState } from "react";
import { Theme } from "./content/Content";
const App = () => {
const [result,setResult] = useState(data)
const [focus, setFocus] = useState(1)

const context = useContext(Theme)
if (!context) throw new Error('Not found')
 
  const {istheme} = context

const handleChange = (iden:number)=> {
  setResult(prev => prev.map((elem) => (
   elem.id === iden ? {...elem, isActive:!elem.isActive }:elem
  )))
}
const handleButton = (clas:string)=>{
   setFocus(+clas)
}

const remove = (id:number)=> {
     setResult(prev => prev.filter(elem => elem.id !== id))
}

  return (
    <div className= {`main ${istheme? 'dark': 'white'}`} >
      <Header />
      <div className="filter">
        <h1>Extensions List</h1>
        <div className="btn-wrapper">
          <button id = '1' className= {`btn-filter ${focus == 1 ? 'active': ''}`} onClick={(e)=> {handleButton(e.currentTarget.id)}}>All</button>
          <button id = '2' className= {`btn-filter ${focus == 2 ? 'active': ''}`} onClick={(e)=> {handleButton(e.currentTarget.id)}}>Ative</button>
          <button id = '3' className= {`btn-filter ${focus == 3 ? 'active': ''}`} onClick={(e)=> {handleButton(e.currentTarget.id)}}>Inactive</button>
        </div>
      </div>
         <div className="carts">
             {focus == 1 && result.map(elem => (
              <Cart key={elem.id} iden ={elem.id}  description={elem.description} name={elem.name} logo={elem.logo} isActive = {elem.isActive} handleChange = {handleChange} remove = {remove}/>
             ))}
               {focus == 2 && result.filter(elem => elem.isActive == true).map(elem => (
              <Cart key={elem.id} iden ={elem.id}  description={elem.description} name={elem.name} logo={elem.logo} isActive = {elem.isActive} handleChange = {handleChange} remove = {remove}/>
             ))}
               {focus == 3 && result.filter(elem => elem.isActive == false).map(elem => (
              <Cart key={elem.id} iden ={elem.id}  description={elem.description} name={elem.name} logo={elem.logo} isActive = {elem.isActive} handleChange = {handleChange} remove = {remove}/>
             ))}
         </div>
    </div>
  );
};

export default App;
