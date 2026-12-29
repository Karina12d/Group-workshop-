import Button from '../components/calculator/Button'

export default {
  title: 'Calculator/Button',
  component: Button,
  decorators: [(Story) => <div className="h-[72px] w-[72px]"><Story /></div>],
}

export const NumberKey = { args: { label: '7', type: 'number' } }
export const Operator = { args: { label: '+', type: 'operator' } }
export const Delete = { args: { label: 'DEL', type: 'delete' } }
export const Clear = { args: { label: 'C', type: 'clear' } }
