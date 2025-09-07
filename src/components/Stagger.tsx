"use client";
import { motion } from "framer-motion";
import { PropsWithChildren } from "react";

export function StaggerContainer({ children }: PropsWithChildren) {
    return (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({ children }: PropsWithChildren) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
        >
            {children}
        </motion.div>
    );
}