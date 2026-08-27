import { useGithubUser } from "./useGithubUser.tsx"

type GithubUserProps = {
    username: string
}

export function GithubUsers({ username } : GithubUserProps) {
    const { user, loading, error } = useGithubUser(username)

    if(loading) {
        return <p>Loading...</p>
    }

    if(error) {
        return <p>Error: {error.message}</p>
    }
    

    return (
        <div>
            <h2>{user?.name}</h2>
            <p>{user?.bio}</p>
            <img src={user?.avatar_url} />
        </div>
    )
}