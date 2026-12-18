import { AboutTeaserBlock } from './AboutTeaser/config'
import { CTABlock } from './CTA/config'
import { GalleryBlock } from './Gallery/config'
import { HeroBlock } from './Hero/config'
import { MissionBlock } from './Mission/config'
import { ProjectSliderBlock } from './ProjectSlider/config'
import { RichTextBlock } from './RichText/config'
import { ServicesGridBlock } from './ServicesGrid/config'
import { StatsBlock } from './Stats/config'
import { TestimonialsBlock } from './Testimonials/config'
import { WorkStepsBlock } from './WorkSteps/config'

/** Blocks available on the HomePage global. */
export const homeBlocks = [
  HeroBlock,
  AboutTeaserBlock,
  ProjectSliderBlock,
  ServicesGridBlock,
  GalleryBlock,
  MissionBlock,
  StatsBlock,
  TestimonialsBlock,
  CTABlock,
  RichTextBlock,
]

/** Pages get every home block plus WorkSteps. */
export const pageBlocks = [...homeBlocks, WorkStepsBlock]
