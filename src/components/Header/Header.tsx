import './header.css'
import logo  from '../../assets/logo.svg'
import logoMun from '../../assets/icon-moon.svg'
import logosun from '../../assets/icon-sun.svg'
import { useContext } from 'react'
import { Theme } from '../../content/Content'
const Header = () => {
  const context = useContext(Theme)
  if (!context) throw new Error('Not found ')
   const {istheme, handleChange} = context;

  return (
     <header className= {`header ${istheme? 'dark': 'white'}`} >
      <img src= {logo} alt="" />
      <img src= {istheme? logoMun : logosun} alt="" className='theme' onClick={()=> {handleChange(!istheme)}}/>
     </header>
  )
}

export default Header
