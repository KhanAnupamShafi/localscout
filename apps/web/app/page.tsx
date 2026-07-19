const HomePage = () => {
  return (
    <div className="flex flex-1 flex-col bg-paper">
      <main className="mx-auto flex w-full max-w-(--desktop-max-width) flex-1 flex-col justify-center px-(--margin-mobile) py-xl lg:px-lg">
        <p className="font-mono text-caption-size font-medium uppercase tracking-(--text-caption-tracking) text-ink-muted">
          Cartographic discovery
        </p>
        <h1 className="mt-sm font-display text-display-size font-bold leading-(--text-display-leading) tracking-(--text-display-tracking) text-on-surface">
          LocalScout
        </h1>
        <p className="mt-md max-w-prose text-body-lg-size leading-(--text-body-lg-leading) text-on-surface-variant">
          AI-powered local business discovery. This scaffold confirms the design token pipeline —
          the full homepage arrives in a later build step.
        </p>
        <p className="mt-lg font-mono text-utility-mono-size tracking-(--text-utility-mono-tracking) text-tertiary">
          37.7749° N · 122.4194° W
        </p>
      </main>
    </div>
  );
};

export default HomePage;
