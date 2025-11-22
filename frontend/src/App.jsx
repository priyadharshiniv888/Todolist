import { useEffect,useState } from "react";
import axios from "axios"
import "./App.css"
const API = "http://localhost:3000";


export default function App() {
  const [store,setstore]=useState([])
  const [form,setform]=useState({
    name:"",
    email:"",
    password:"",
    id:"",

  });

  async function getdata(){
    try{
      const res=await axios.get(`${API}/list`);
      setstore(res.data  || []);
    }
    catch(err){
      console.error("getdata error:",err);
      alert("failed to fetch users");
    } 
  }  

  async function adddata(e){
    e.preventDefault();
    try{
      const{name,email,password}=form;
      await axios.post(`${API}/list`,{name,email,password});
      setform({name:"",email:"",password:"",id:""});
      await getdata();
      alert("values added");

    }
    catch(err){
      console.error("adduser:",err);
      alert("failed to add values");
    }
  }
  
  
  async function updatedata(e){
    e.preventDefault();
    try{
      const{id,name,email,password}=form;
     // if(!id) return alert("please provide user id to update the data");
      await axios.put(`${API}/list/${id}`,{name,email,password});
      setform({name:"",email:"",password:"",id:""});
      await getdata();
      alert("data updated");
    }
   catch(err){
    console.error("updateuser error:",err);
    alert("failed to update the data");
   } 
  }

  async function deletedata(id){
    try{
       if(!window.confirm("delete this data/")) return;
       await axios.delete(`${API}/list/${id}`);
       await getdata();
       alert("data deleted");

    }
   catch(err){
    console.error("deleteuser error:",err);
    alert("failed to delete the data");
   } 
  }

   
   useEffect(() => {
    getdata();
  }, []);

  return (
    <div className="qq">
    <form className="ww" onSubmit={adddata}>
      <h3>Add Datas</h3>
      <input type="text" placeholder="Name" value={form.name} onChange={(e)=> setform((f)=>({...form,name:e.target.value}) )}/>
      <input type="text" placeholder="Email" value={form.email} onChange={(e)=>setform((f)=>({...form,email:e.target.value}) )}/>
      <input type="text" placeholder="Password" value={form.password} onChange={(e)=>setform((f)=>({...form,password:e.target.value}))}/>
      <button type="submit">Add</button>
    </form>
    <form className="ww" onSubmit={updatedata}>
      <h3>update Datas</h3>
      <input type="text" placeholder="Name" value={form.name} onChange={(e)=> setform((f)=>({...form,name:e.target.value}) )}/>
      <input type="text" placeholder="Email" value={form.email} onChange={(e)=>setform((f)=>({...form,email:e.target.value}) )}/>
      <input type="text" placeholder="Password" value={form.password} onChange={(e)=>setform((f)=>({...form,password:e.target.value}))}/>
      <button type="submit">update</button>
    </form>
    
    
          <section className="list">
        <h3>All Users</h3>
        {store.length === 0 ? (
          <p>No users</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {store.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <button
                      onClick={() =>
                        setform({
                          id: String(u.id),
                          name: u.name,
                          email: u.email,
                          password: "",
                        })
                      }
                    >
                      Edit
                    </button>
                    <button onClick={() => deletedata(u.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    
    
    
    
    
    </div>

  )
}


