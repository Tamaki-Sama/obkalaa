import { refresh } from "next/cache"
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies"
import { cookies } from "next/headers"
import { Suspense } from "react"
export default async function Page() {
    return (
        <section>
            <Suspense>
                <Interface />
            </Suspense>
        </section>
    )
}
async function Interface() {
    const cookiesStore = await cookies()
    const userTag = cookiesStore.get('userTag')?.value
    
    if (!userTag)
        return (<>
            <form action={async(formData: FormData) =>  {'use server';saveCookie(formData.get('userName') as string, formData.get('password') as string, cookiesStore)}}>login <br /> name: <input name="userName" /><br /> password: <input name="password" /><button type="submit">login</button></form>{userTag}
        </>)
    else
        return <User userTag={userTag} />
}
async function User({ userTag } : { userTag: string }){
    return (
        <p>your tag is: {userTag}</p>
    )
}
async function saveCookie(userName: string, password: string, cookiesStore: ReadonlyRequestCookies){
    'use server'
    cookiesStore.set('userTag', `a${userName}with${password}`)
    console.log(cookiesStore.get('userTag'))
    refresh()
}