const COLOR_COUNT = 4;
const SIZE_COUNT = 2;

function ModelSkeleton() {
  return (
    <section
      className="common-padding"
      role="status"
      aria-busy="true"
      aria-label="Loading 3D model"
    >
      <span className="sr-only">Loading interactive 3D model...</span>
      <div className="screen-max-width" aria-hidden="true">
        <div className="skeleton-shimmer mb-5 h-9 w-72 max-w-[80%] rounded-full sm:w-80 md:h-12 md:w-96 lg:mb-0 lg:h-15 lg:w-[28rem]" />
        <div className="mt-5 flex flex-col items-center">
          <div className="flex-center relative h-[75vh] w-full overflow-hidden md:h-[90vh]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(143,138,129,0.14)_0%,_rgba(16,16,16,0.06)_45%,_transparent_70%)]" />
            <div className="bg-zinc/80 relative aspect-[9/19] h-[66%] max-h-[560px] min-h-[280px] rounded-[2.75rem] border border-white/15 p-2.5 shadow-[0_0_80px_rgba(255,255,255,0.04)]">
              <div className="absolute top-[18%] -left-[3px] h-5 w-[3px] rounded-l-sm bg-white/15" />
              <div className="absolute top-[26%] -left-[3px] h-9 w-[3px] rounded-l-sm bg-white/15" />
              <div className="absolute top-[36%] -left-[3px] h-9 w-[3px] rounded-l-sm bg-white/15" />
              <div className="absolute top-[28%] -right-[3px] h-14 w-[3px] rounded-r-sm bg-white/15" />
              <div className="skeleton-shimmer relative h-full w-full overflow-hidden rounded-[2.15rem] border border-white/5">
                <div className="absolute top-3 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-black/90 ring-1 ring-white/5" />
                <div className="absolute bottom-2.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/15" />
              </div>
            </div>
          </div>
          <div className="mx-auto w-full">
            <div className="skeleton-shimmer mx-auto mb-5 h-5 w-52 rounded-full" />
            <div className="flex-center">
              <div className="color-container">
                {Array.from({ length: COLOR_COUNT }).map((_, i) => (
                  <span
                    key={i}
                    className="skeleton-shimmer mx-2 h-6 w-6 rounded-full"
                  />
                ))}
              </div>
              <div className="size-btn-container">
                {Array.from({ length: SIZE_COUNT }).map((_, i) => (
                  <span
                    key={i}
                    className="skeleton-shimmer h-10 w-10 rounded-full"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ModelSkeleton;
