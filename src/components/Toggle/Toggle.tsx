type ToggleProps = {
  checked: boolean
  iden: number
  handleChange: (iden: number, checked: boolean) => void
}

const Toggle = ({ checked, handleChange, iden }: ToggleProps) => {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => handleChange(iden, e.target.checked)}
    />
  )
}

export default Toggle
