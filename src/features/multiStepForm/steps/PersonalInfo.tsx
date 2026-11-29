import Button from "../../../components/ui/Button";

export default function PersonalInfo() {
  return (
    <section className="mx-auto flex flex-col justify-between p-4">
      <div className="mt-3">
        <h3 className="py-3 text-start text-3xl font-bold tracking-wide text-blue-950">
          Personal info
        </h3>
        <span className="text-md py-4 text-gray-500">
          Please provide your name,email address and phone number
        </span>

        {/* inputs */}
        <div className="flex flex-col gap-y-4 py-3">
          <form>
            <label>Name</label>
            <input
              type="text"
              required
              placeholder="Vanessa Mint"
              className="mt-2 w-full rounded-md p-2 outline-1 -outline-offset-1 outline-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-Blue-950"
            />
          </form>

          <form>
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
              className="mt-2 w-full rounded-md p-2 outline-1 -outline-offset-1 outline-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-950"
            />
          </form>

          <form>
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="+974 *** ****"
              required
              className="mt-2 w-full rounded-md p-2 outline-1 -outline-offset-1 outline-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-950"
            />
          </form>
        </div>
      </div>

      <Button />
    </section>
  );
}
