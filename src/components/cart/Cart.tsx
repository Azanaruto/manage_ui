import { Theme } from '../../content/Content'
import Toggle from '../Toggle/Toggle'
import './cart.css'
import { useContext } from 'react'

type CartProps = {
  logo: string
  iden: number
  name: string
  description: string
  isActive: boolean
  handleChange: (iden: number, checked: boolean) => void
  remove: (iden: number) => void
}


const Cart = ({logo,iden,name,description,isActive,handleChange,remove}: CartProps) => {

  const context = useContext(Theme)
if (!context) throw new Error('Not found')
 
  const {istheme} = context

  return (
    <div className= {`cart ${istheme? 'darkСart': 'whiteCart'}`}>
     <div className="top">
       <img src={logo} alt=""  className='icon'/>
       <div className="cart-text">
        <h4 className='the'> {name}</h4>
        <p className='the'>{description}</p>
       </div>
     </div>
     <div className="botton">
      <button className='btn-cart' onClick={()=> remove(iden)}>Remove</button>
       <Toggle checked={isActive} handleChange = {handleChange} iden = {iden}/>
     </div>
    </div>
  )
}

export default Cart
