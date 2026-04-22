const clients = [
  "Godrej & Boyce",
  "IMFA",
  "Hindalco",
  "Dalmia Cement",
  "Vedanta",
  "SAIL",
  "JSW Steel",
  "Ultratech",
];

export default function LogoStrip() {
  return (
    <section className="section-navy border-y border-white/[0.05] py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <p className="text-center text-[0.6875rem] font-bold tracking-[0.16em] uppercase text-[#3A5A72] mb-8">
          Deployed at leading manufacturers across India &amp; beyond
        </p>
        <div className="flex items-center justify-center gap-6 sm:gap-10 flex-wrap">
          {clients.map((name) => (
            <div
              key={name}
              className="partner-logo min-w-[9rem] text-center"
            >
              <span className="text-[#5A7A96] text-sm font-semibold tracking-wide">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
