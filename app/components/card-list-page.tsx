type CardItem = {
  id: string;
  title: string;
  description: string;
};

type CardListPageProps = {
  heading: string;
  items: CardItem[];
  emptyMessage?: string;
  titleClassName?: string;
  /** Text color classes for all text, replacing the default colors. */
  textColorClassName?: string;
  /** Text color classes for the h1 only, taking precedence over textColorClassName. */
  h1ColorClassName?: string;
};

export default function CardListPage({
  heading,
  items,
  emptyMessage,
  titleClassName = "",
  textColorClassName,
  h1ColorClassName,
}: CardListPageProps) {
  const headingColor = textColorClassName ?? "text-black dark:text-zinc-50";
  const bodyColor = textColorClassName ?? "text-zinc-600 dark:text-zinc-400";

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-16 font-sans dark:bg-black">
      <div className="w-full max-w-4xl">
        <h1
          className={`text-3xl font-semibold tracking-tight ${h1ColorClassName ?? headingColor}`}
        >
          {heading}
        </h1>
        {items.length > 0 ? (
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {items.map(({ id, title, description }) => (
              <li
                key={id}
                className="min-w-0 break-words border-t border-zinc-200 pt-4 dark:border-zinc-800"
              >
                <h2
                  className={`text-lg font-medium ${headingColor} ${titleClassName}`}
                >
                  {title}
                </h2>
                <p className={`mt-1 leading-7 ${bodyColor}`}>
                  {description}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className={`mt-10 leading-7 ${bodyColor}`}>
            {emptyMessage}
          </p>
        )}
      </div>
    </main>
  );
}
