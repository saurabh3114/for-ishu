"use client";

import { motion } from "framer-motion";
import { galleryItems } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

export function MemoryGallery() {
    return (
        <Section id="gallery" variant="bare">
            <SectionHeader
                eyebrow="Memories"
                title="Frames of us"
                align="center"
            />
            <div className="space-y-6">
                {galleryItems.map(({ title, description, image }, index) => (
                    <motion.figure
                        key={title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]"
                    >
                        <div className="relative aspect-[16/9] overflow-hidden bg-wine">
                            <img
                                src={image}
                                alt={title}
                                className="h-full w-full object-cover opacity-90"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                        </div>
                        <figcaption className="px-5 py-5 sm:px-6">
                            <h3 className="font-serif text-xl text-white">{title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-white/45">{description}</p>
                        </figcaption>
                    </motion.figure>
                ))}
            </div>
        </Section>
    );
}
