import { useQuery } from "@tanstack/react-query";
import { useState } from "react";


const Pagination = () => {
    const limit =10;
    const [page,setpage]=useState(0);
    const productsFetch = async (page=0) =>{
        const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${page* limit}`);
        const productRes = await res.json();
        return productRes;
    }



    const {data,isLoading} = useQuery({
        queryKey:['products',page],
        queryFn: () => productsFetch(page),
    })
    console.log(data);
  return (

    <div>
        <div className="pagination">
            <span>Current Page: {page +1}</span> 
            <button disabled={page===0}
            onClick={()=>{
                setpage(old => Math.max(old-1,0))
            }}
            >Prev Page</button>
            <button disabled={data?.products?.length < limit}
            onClick={()=> {
                if(data?.products?.length==limit){
                    setpage(old =>old+1);
                }
            }}
            >Next Page</button>
            <span>Last Page : {data?.total && Math.ceil(data?.total / limit)}</span>
        </div>
        <div className="products_container">
            { isLoading? <h2>Loading...!</h2>: data?.products.map((product)=>
            (
                <h2 key={product.id} > {product.title}</h2>
            ))}
        </div>
    </div>
  )
}

export default Pagination