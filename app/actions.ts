export const search = async (formData: FormData) => {
    'use server'
    console.log(formData.get('text'))
    navigate(`${formData.get('text')}`)
}

export const navigate = async (url: string) => {
    'use client'
    const { useRouter } = await import('next/navigation')
    const router = useRouter()
    console.log(url)
    router.push(url)
}