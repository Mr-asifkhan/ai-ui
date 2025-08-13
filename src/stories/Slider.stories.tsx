import type { Meta, StoryObj } from '@storybook/react'
import { Slider } from '../components/ui/Slider'
import { useState } from 'react'

function Demo() {
  const [val, setVal] = useState(0.5)
  return (
    <Slider id="s" label="Temperature" min={0} max={1} step={0.01} value={val} onChange={(e) => setVal(parseFloat(e.target.value))} />
  )
}

const meta = {
  title: 'UI/Slider',
  component: Demo,
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

