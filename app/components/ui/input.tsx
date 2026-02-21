'use client'

import { ReactNode } from "react"

export default function Input({type, ...args} : { type?: 'full' | 'inline' }) {
    if (type == 'full') {
        return <input className="" {...args} />
    }
    return (
        <input {...args} />
    )
}