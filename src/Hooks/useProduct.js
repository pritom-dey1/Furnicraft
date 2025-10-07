import { useEffect, useState } from "react"

const useProduct = () => {
    const [product , setProduct] = useState([]);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState(null);
    useEffect(() => {
        fetch('https://raw.githubusercontent.com/shakilahmedatik/homeDecor/refs/heads/main/public/furnitureData.json')
        .then(res => res.json())
        .then(data => {
            setProduct(data);
            setLoading(false);
        }).catch(err => {
            setError(err);
            setLoading(false);
        })

    },[])
    return [product , loading , error];
}

export default useProduct;