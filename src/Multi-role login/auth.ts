

export interface user {
    id : number;
    name : string;
    email : string;
    role : string;
}

const Users : user[] = [
    {id:1, name:"Alice", email:"eg@gmail.com" , role:"admin"},
]

function generateAuthToken(): string {
    return "token_" + Math.random().toString(36).slice(2, 11);
}

export const getUser = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const token = generateAuthToken();
    return [200, token, Users] as const;
};

export const login = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const token = generateAuthToken();
    return [200, token, Users] as const;
};