"use client"
import { usePathname } from "next/navigation"


export default function NotFound() {
    const pathname = usePathname()
    const product = pathname.split("/")
    return <div> lost {product[1]} </div>
}