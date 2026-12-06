import Button from "../../../ui/Button";

export default function PersonalInfo() {
  return (
    <section className="mx-auto flex h-full w-full max-w-lg flex-col justify-between p-2 md:p-4">
      <div>
        <h1 className="py-3 text-2xl font-bold tracking-wide text-blue-950 md:text-3xl">
          Personal info
        </h1>

        <p className="py-2 text-gray-500 md:py-4">
          Please provide your name, email address and phone number.
        </p>

        <form className="flex flex-col gap-4 py-3">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-blue-950"
            >
              Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Vanessa Mint"
              className="mt-2 w-full rounded-md border border-gray-300 p-3 outline-none focus:border-blue-950"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-blue-950"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-md border border-gray-300 p-3 outline-none focus:border-blue-950"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-blue-950"
            >
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+974 *** ****"
              className="mt-2 w-full rounded-md border border-gray-300 p-3 outline-none focus:border-blue-950"
            />
          </div>
        </form>
      </div>

      <Button />
    </section>
  );
}
