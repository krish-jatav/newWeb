
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="px-5 py-14 ">
      <div className="rounded-3xl bg-[#f16b5084] px-7 py-12 text-white md:px-14 md:py-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[#F16B50]">
              Let's work together
            </p>

            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
              Have a project in mind?
              <br />
              <span className="text-[#F16B50]">
                Let's make it happen.
              </span>
            </h2>

            <p className="mt-5 text-base text-white/60 md:text-lg">
              Have an idea or a challenge? We'd love to hear about it.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F16B50] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#202020]"
            >
              Start a project
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
