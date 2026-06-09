interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-16">
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-on-surface md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-on-surface-variant/75 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}
