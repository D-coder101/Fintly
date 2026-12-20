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
      className="section min-h-screen py-20 px-6 md:px-10 lg:px-20 flex flex-col gap-y-10"
      id={category}
    >
      {/*Headers */}
      {showHeader && (
        <div className="text-center grid gap-3 md:w-8/10 lg:w-1/2 mx-auto">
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
      {children}
    </section>
  );
}

export default Section;
