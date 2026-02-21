'use client'

import { ReactNode } from "react"

export default function Button({type, children, ...args} : { type?: 'primary' | 'secondary' | 'text', children: ReactNode }) {
    if (type == 'primary') {
        return <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md w-full" style={{cursor: 'pointer'}} {...args}>{children}</button>
    }
    if (type == 'secondary') {
        return <button className="w-full md:w-auto" {...args}>{children}</button>
    }
    if (type == 'text') {
        return (
            <button className="hoverable" {...args}>{children}</button>
        )
    }
    return (
        <button {...args}>{children}</button>
    )
}