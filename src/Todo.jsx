import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Field, Form, Formik } from 'formik';


const Todo = () => {
  const queryClient = useQueryClient();
     const { data, isLoading, isError, error } = useQuery({
        queryKey:['todo'],
        queryFn: async () => {
          const res = await fetch("http://localhost:4000/todo");
          if (!res.ok) {
            throw new Error("Failed to fetch todos");
          }
          return res.json();
        },
           
       });

    // const getmutation = useMutation({
    //   mutationFn: () => fetch("https://jsonplaceholder.typicode.com/todos").then((res)=> res.json()),
    //   onSuccess: ()=> {console.log("Success")},
    //   onError: (error) => {console.log(error) }

    // });

    // {getmutation.isLoading && <h1>Loading...</h1>}
    // {getmutation.isError && <h1>Error...</h1>
    //   {getmutation.error?.message && <p>{getmutation.error.message}</p>}
    // }

const createNewTodo = useMutation({
mutationFn: async (values) => {
  const res = await fetch("http://localhost:4000/todo", {
    method:"POST",
    headers: {
      "Content-Type": "application/json",
    },
    body:JSON.stringify(values),
  });
  if (!res.ok) {
    throw new Error("Failed to create todo");
  }
  return res.json();
},
onSuccess:() => {
  queryClient.invalidateQueries({queryKey:['todo']});
}
});

         

    const initialValues = {
      title:"",
      descriptions:""
    }

const onSubmit = (values, { resetForm }) =>{
  console.log(values);
  createNewTodo.mutate(values);
  resetForm();
}
 if (isLoading) return <h1>Loading...</h1>
          if (isError) return <h1>{error?.message || "Error loading todos"}</h1>
  return (
    <>
    {/* <button onClick={ () => getmutation.mutate()}>Get Todos</button> */}
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
<Form>
<Field name="title" placeholder="Enter Todo Title" />
<Field name="descriptions" placeholder="Enter Todo Description"/>
<button type="submit">Add New Todo</button>
</Form>

    </Formik>

    <div className='contatiner'>


 
   {/* {getmutation.data && getmutation.data?.map((todo)=> (
    <div key={todo.id} className={`todo ${todo.completed ? "Done":""}`}>
          
      {todo.title}
      <span >
        {todo.completed ? "Done" : "Pending"}
      </span>
    </div>
   ) )} */}



 {data && data?.map((todo,idx)=> (
   <div key={todo.id ?? idx} className={`todo `}>
          
      {todo.title}

    </div>
   ) )}
    </div>
    </>
  )
}

export default Todo