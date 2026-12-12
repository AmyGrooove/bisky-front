import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { Text } from '@shared/ui/Text'
import { Icon } from '../core/Icon'
import st from './IconStories.module.scss'
import { ICON_NAMES } from './ICON_NAMES'

const meta = {
  title: 'Shared/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: {
    name: 'alertCircle',
    size: 24,
  },
  argTypes: {
    className: { control: 'text', table: { type: { summary: 'string' } } },
    name: {
      control: 'select',
      options: ICON_NAMES,
      table: { type: { summary: 'TIconName' } },
    },
    ref: { control: false, table: { type: { summary: 'Ref<SVGSVGElement>' } } },
    render: {
      control: false,
      table: { type: { summary: 'useRender.ComponentProps<"svg">["render"]' } },
    },
    size: {
      control: 'select',
      options: [8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48],
      table: { type: { summary: 'TIconSize' } },
    },
  },
} satisfies Meta<typeof Icon>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Icon name="alertCircle" />,
}

const Sizes: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={16}>
      <Icon {...args} size={16} />
      <Icon {...args} size={24} />
      <Icon {...args} size={32} />
      <Icon {...args} size={40} />
    </Box>
  ),
}

const AllIcons: TStory = {
  render: (args) => (
    <Box flexWrap="wrap" gap={16}>
      {ICON_NAMES.map((iconName) => {
        return (
          <Box
            alignItems="center"
            flexDirection="column"
            gap={8}
            key={iconName}
            style={{ width: 80 }}
          >
            <Icon {...args} name={iconName} />
            <Text className={st.iconName}>{iconName}</Text>
          </Box>
        )
      })}
    </Box>
  ),
}

export { DocsPreview, Sizes, AllIcons }
export default meta
