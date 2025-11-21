import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const EditEmpPage = () => {
    let {id} = useParams()
    console.log(id);
    async function getEditEmployee(){
        let res = await api.get (`/employee/${id}`);
        console.log(res.data);
    }
    useEffect(()=>{
        getEditEmployee();
    },[])
    

  return (
    <div>
       getEditEmployee
    </div>
  )
}

export default EditEmpPage