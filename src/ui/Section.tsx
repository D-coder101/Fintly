function Section({
  category,
  title,
  description,
  children,
  showHeader = true,
}: {
  category?: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  showHeader?: boolean;
}) {
  return (
    <section
      className="min-h-screen py-20 flex flex-col gap-y-10"
      id={category}
    >
      {showHeader && (
        <div className="text-center grid gap-3 px-4 md:px-0 md:max-w-1/2 mx-auto">
          {category && (
            <span className="justify-self-center text-sm w-fit rounded-2xl text-violet-700 font-medium bg-violet-100 px-3 py-1">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </span>
          )}
          <p className="text-black font-semibold text-2xl md:text-4xl">
            {title}
          </p>
          <p className="text-base md:text-lg">{description}</p>
        </div>
      )}

      {/*Main content */}
      <div className="w-[95%] md:max-w-7xl mx-auto flex-center">{children}</div>
    </section>
  );
}

export default Section;
