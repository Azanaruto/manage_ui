import './toggle.css'
const Toggle = ({ checked,handleChange,iden}) => {
  return (
    <label className="switch">
      <input type="checkbox" checked = {checked} onChange={()=> {handleChange(iden)}} />
      <span className="slider" />
    </label>
  );
};

export default Toggle; 
