export function Footer() {
  return (
    <footer className="min-h-[440px] bg-black pb-24 text-white md:pb-0">
      <div className="page-shell pt-20">
        <h2 className="font-editorial text-4xl italic leading-none tracking-tight md:text-5xl">
          Running Vision
        </h2>
        <p className="mt-3 max-w-sm text-lg leading-[1.2] text-white/80">
          Running Vision is the
          <br />
          definitive online
          <br />
          destination for a creative
          <br />
          lifestyle running community.
        </p>
        <strong className="mt-5 block text-sm font-semibold text-white/90">
          {"\u2316"} Jakarta, Indonesia.
        </strong>
      </div>
    </footer>
  );
}