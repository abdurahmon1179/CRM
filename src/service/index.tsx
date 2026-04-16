import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { instance } from "../hooks";
import toast from "react-hot-toast";
import { PATH } from "../components";
import type { NavigateFunction } from "react-router-dom";

export const LoginFn = (setCookies: (name: "token", value: any) => void, navigate: NavigateFunction, queryClient: QueryClient) => {
    const data = useMutation({
        mutationFn: (body: { email: string; password: string }) =>
            instance().post("/auth/login", body),
        onSuccess: (res) => {
            toast.success(res.data.message.toUpperCase())
            setTimeout(() => {
                setCookies("token", res.data.data.tokens.accessToken)
                navigate(PATH.stacks)
                queryClient.removeQueries({ queryKey: ['me'] })
            }, 1000)
        },
        onError: (err: any) => toast.error(err.message),
    })
    return data
}

export const Create = (
    token: string,
    URL: string,
    navigate: NavigateFunction,
    queryClient: QueryClient,
    path: string
) => {
    const data = useMutation({
        mutationFn: (body: any) => instance(token).post(URL, body),

        onSuccess: () => {
            toast.success("Successfully created")

            setTimeout(() => {
                queryClient.invalidateQueries({ queryKey: [path] }) 
                navigate("/" + path)
            }, 1000)
        },

        onError: (err: any) => {
            toast.error(err.message)
        }
    })

    return data
}

export const Update = (
    token: string,
    URL: string,
    navigate: NavigateFunction,
    queryClient: QueryClient,
    path: string,
    invalidateKeys: string[]
) => {
    const data = useMutation({
        mutationFn: (body: any) => instance(token).patch(URL, body),

        onSuccess: () => {
            toast.success("Successfully updated")

            setTimeout(() => {

                invalidateKeys.forEach((key) => {
                    queryClient.invalidateQueries({ queryKey: [key] })
                })

                navigate("/" + path)

            }, 1000)
        },

        onError: (err: any) => {
            toast.error(err.message)
        }
    })

    return data
}

export const Delete = (
    token: string,
    URL: string,
    queryClient: QueryClient,
    navigate: NavigateFunction,
    queryKey: string
) => {
    const data = useMutation({
        mutationFn: () => instance(token).delete(URL),
        onSuccess: () => {
            toast.success("Successfully deleted")

            setTimeout(() => {
                queryClient.invalidateQueries({ queryKey: [queryKey] })
                navigate(-1)
            }, 1000)
        }
    })

    return data
}

export const getById = (queryKey: string, token: string, URL: string, id: string | undefined) => {
    const data = useQuery({
        queryKey: [queryKey, id],
        queryFn: () => instance(token).get(URL).then(res => res.data.data)
    })
    return data
}

export const GetAll = (queryKey: string, filteredProps: any[], token: string, URL: string, params: any) => {
    const data = useQuery({
        queryKey: [queryKey, [...filteredProps]],
        queryFn: () => instance(token).get(URL, { params: params ? params : {} }).then(res => res.data.data)
    })
    return data
}