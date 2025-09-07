import React, { ReactNode } from 'react'

const SajuText = ({ children, className }: { children: ReactNode, className?: string }) => {
    return (
        <div className={`text-center ${className || ""}`}>
            {children}
        </div>
    )
}

export default SajuText
