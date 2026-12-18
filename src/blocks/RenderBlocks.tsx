import type { ComponentType } from 'react'

import type { HomePage, Page } from '@/payload-types'
import { AboutTeaserBlock } from './AboutTeaser/Component'
import { CTABlock } from './CTA/Component'
import { GalleryBlock } from './Gallery/Component'
import { HeroBlock } from './Hero/Component'
import { MissionBlock } from './Mission/Component'
import { ProjectSliderBlock } from './ProjectSlider/Component'
import { RichTextBlock } from './RichText/Component'
import { ServicesGridBlock } from './ServicesGrid/Component'
import { StatsBlock } from './Stats/Component'
import { TestimonialsBlock } from './Testimonials/Component'
import { WorkStepsBlock } from './WorkSteps/Component'

type Block = NonNullable<Page['layout'] | HomePage['layout']>[number]
type BlockType = Block['blockType']
type BlockProps<T extends BlockType> = Extract<Block, { blockType: T }> & { priority?: boolean }

const components: { [T in BlockType]: ComponentType<BlockProps<T>> } = {
  hero: HeroBlock,
  aboutTeaser: AboutTeaserBlock,
  projectSlider: ProjectSliderBlock,
  servicesGrid: ServicesGridBlock,
  gallery: GalleryBlock,
  mission: MissionBlock,
  stats: StatsBlock,
  testimonials: TestimonialsBlock,
  workSteps: WorkStepsBlock,
  cta: CTABlock,
  richText: RichTextBlock,
}

/** Maps each CMS block to its component. The first block gets image priority (LCP). */
export function RenderBlocks({ blocks }: { blocks: Block[] | null | undefined }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, index) => {
        const Component = components[block.blockType] as ComponentType<Block & { priority?: boolean }>
        return <Component key={block.id ?? index} {...block} priority={index === 0} />
      })}
    </>
  )
}
