import axios from "axios";
import { useQuery } from "react-query";

type User = {
    name: string;
    bio: string;
    avatar_url: string; 
}

export function useGithubUser(username: string) {
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['users', username],
        queryFn: async () => {
            const response = await axios.get<User>(`https://api.github.com/users/${username}`);
            return response.data;
        }
    })
}


    return{
        user: data,
        loading: isLoading,
        error: error as Error | null,
        refetch: () => refetch()
    }