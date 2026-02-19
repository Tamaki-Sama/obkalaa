import { refresh } from "next/cache"
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies"
import { cookies } from "next/headers"
import { Suspense } from "react"
import Form from 'next/form'

export default async function Page() {
    return (
        <section className="max-w-2xl mx-auto">
            <h2 className="mb-6">User Account</h2>
            <Suspense>
                <Interface />
            </Suspense>
        </section>
    )
}

async function Interface() {
    const cookiesStore = await cookies()
    const userTag = cookiesStore.get('userTag')?.value
    
    if (!userTag) {
        return (
            <div className="info">
                <h3 className="mb-4">Login</h3>
                <Form action={async(formData: FormData) => {
                    'use server'
                    await saveCookie(
                        formData.get('userName') as string, 
                        formData.get('password') as string, 
                        cookiesStore
                    )
                }}>
                    <label htmlFor="userName">Username:</label>
                    <input 
                        name="userName" 
                        id="userName"
                        type="text"
                        required
                        placeholder="Enter your username"
                    />
                    <label htmlFor="password">Password:</label>
                    <input 
                        name="password" 
                        id="password"
                        type="password"
                        required
                        placeholder="Enter your password"
                    />
                    <button type="submit">Login</button>
                </Form>
            </div>
        )
    } else {
        return <User userTag={userTag} />
    }
}

async function User({ userTag } : { userTag: string }){
    return (
        <div className="info">
            <h3>Welcome back!</h3>
            <p className="mt-4">Your user tag: <span className="font-mono font-semibold">{userTag}</span></p>
        </div>
    )
}

async function saveCookie(userName: string, password: string, cookiesStore: ReadonlyRequestCookies){
    'use server'
    cookiesStore.set('userTag', `a${userName}with${password}`)
    console.log(cookiesStore.get('userTag'))
    refresh()
}