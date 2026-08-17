import useInView from '../hooks/useInView';

/**
 * Adds `is-inview` to its wrapper the first time it scrolls into view, which
 * triggers every `.reveal-line` / `.rise` child underneath it. One observer
 * per block instead of one animation per element.
 */
export default function ScrollReveal({
  as: Tag = 'div',
  className = '',
  threshold = 0.18,
  children,
  ...rest
}) {
  const [ref, inView] = useInView({ threshold });

  return (
    <Tag ref={ref} className={`${className} ${inView ? 'is-inview' : ''}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
