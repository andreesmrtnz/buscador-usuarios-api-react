import { useState, useEffect } from "react"

const API_URL = 'https://randomuser.me/api'

export const useUsuarios = () => {
    const [usuarios, setUsuarios] = useState([])

    useEffect(() => {
        fetch(API_URL + '/?results=20')
            .then(response => response.json())
            .then(data => {
                const { results } = data
                setUsuarios(results)
            })
    }, [])

    return [usuarios, setUsuarios]
}
