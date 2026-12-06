type RoutePlaceholderProps = {
  title: string;
};

export default function RoutePlaceholder({ title }: RoutePlaceholderProps) {
  return (
    <section aria-labelledby="route-placeholder-title">
      <h1 id="route-placeholder-title">{title}</h1>
    </section>
  );
}
