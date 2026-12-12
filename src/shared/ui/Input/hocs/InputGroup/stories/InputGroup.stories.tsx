import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { InputGroup } from '../core/InputGroup'
import type { IInputGroupProps } from '../types/IInputGroupProps'
import { INPUTS } from './INPUTS'

const InputGroupPreview = (props: IInputGroupProps) => {
  const { inputs } = props
  const [values, setValues] = useState<Record<string, string>>({})

  const editableInputs = inputs.map((input) => ({
    ...input,
    value: values[input.name] ?? input.value,
    onChange: (value: string) => {
      setValues((current) => ({ ...current, [input.name]: value }))
    },
  }))

  return <InputGroup inputs={editableInputs} />
}

const meta = {
  title: 'Shared/InputGroup',
  component: InputGroup,
  tags: ['autodocs'],
  args: { inputs: INPUTS.slice(0, 2) },
  argTypes: {
    inputs: {
      control: false,
      table: { type: { summary: 'readonly IInputGroupItem[]' } },
    },
  },
  render: InputGroupPreview,
} satisfies Meta<typeof InputGroup>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <InputGroupPreview inputs={meta.args.inputs} />,
}

const TwoInputs: TStory = {}

const ThreeInputs: TStory = {
  args: { inputs: INPUTS.slice(0, 3) },
}

const FourInputs: TStory = {
  args: { inputs: INPUTS },
}

export { DocsPreview, TwoInputs, ThreeInputs, FourInputs }
export default meta
