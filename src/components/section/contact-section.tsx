import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    
      <div className="relative mb-24 flex flex-col items-center gap-4 text-center">

        <p className="mx-auto max-w-[500px] text-muted-foreground text-xl  leading-relaxed">
                    Feel free to shoot me an{" "}
                    <Link href={`mailto:${DATA.contact.email}`} className="text-foreground underline underline-offset-4">
                      email.
                    </Link>{" "}
                    
                  </p>
      </div>
  );
}

