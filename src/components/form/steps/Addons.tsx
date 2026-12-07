export default function Addons() {
  return (
    <section className="mx-auto flex h-full w-full max-w-lg flex-col justify-between p-2 md:p-4">
      <div>
        <h3 className="py-3 text-2xl font-bold tracking-wide text-blue-950 md:text-3xl">
          Pick Add-ons
        </h3>
        <p className="py-2 text-gray-500 md:py-4">
          Add-ons help enhancing your gaming experience
        </p>

        {/* Addon cards */}
        <div className="mt-4 mb-4 grid grid-cols-1 gap-3 py-4 md:grid-cols-3 md:gap-4"></div>
      </div>
    </section>
  );
}
