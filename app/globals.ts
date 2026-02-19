type User = {
    name: string,
    id: ID,
    email: string,
    password: string
}
type Item = {
    id: ID,
    name: string,
    images: string[],
    categories: string[],
    available: boolean | number,
    description: string,
    search: string
    comments: ID[],
    sellerId: ID,
}
type CommentObject = {
    id: ID,
    message: string,
    userId: ID
}
type Category = {
    id: ID,
    name: string,
    image?: string | null,
    search: string,
    description: string
}

type ID = number | string;