"use client";
import React from 'react'
import { motion } from "framer-motion";
import { PropsWithChildren } from "react";

const Motion = ({ children }: PropsWithChildren) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }} // 살짝 일찍 발동
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    )
}

export default Motion
