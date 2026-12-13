interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  theme?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export function SectionHeading({
  kicker,
  title,
  description,
  theme = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses}`}>
      <div className="flex items-center gap-3 mb-3">
        <span
          aria-hidden="true"
          className={`h-px w-8 ${isDark ? 'bg-[#C6A66B]' : 'bg-[#C6A66B]'}`}
        />
        <span
          className={`text-xs font-bold tracking-[0.18em] uppercase ${
            isDark ? 'text-[#E3C693]' : 'text-[#9F5C40]'
          }`}
        >
          {kicker}
        </span>
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight ${
          isDark ? 'text-[#F8F4ED]' : 'text-[#302C28]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-[1.7] max-w-2xl ${
            isDark ? 'text-[#E5DDD0]' : 'text-[#5A5248]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
