import { SectionBadge } from './section-badge'
type Props = { title: string; className?: string }


const SectionTag = ({ title, className }: Props) => {
    return <SectionBadge className={className}>{title}</SectionBadge>
}

export default SectionTag
