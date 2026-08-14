import { useState } from "react";

const Signup = () => {

  const [form, setForm] = useState({
    name: "", 
    email: "", 
    password: ""
  })

  const submitForm = (e) => {
    e.preventDefault(); 
    console.table(form)

    // validate the form 


    // upon successful submission show success message. 


  }

  const handleChange = (e) => {
    const name = e.target.name; 
    const value = e.target.value; 
    console.log(name, value)
    setForm({
      ...form, 
      [name]: value
    })
  }

  return (
    <>
      <div>

      </div>

      <div>
         <form onSubmit={submitForm}>
          <div>
            <label htmlFor="name">Name</label>
            <input type="text" name="name" id="name" placeholder='enter your name' onChange={handleChange}/>
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input type="text" name="email" id="email" placeholder='enter your email' onChange={handleChange}/>
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="text" name="password" id="password" placeholder='enter your password' onChange={handleChange}/>
          </div>
          <div>
            <input type="submit" value="submit" />
            <input type="reset" value="reset" />
          </div>
        </form>

        <div>
          {JSON.stringify(form)}
        </div>

      </div>

     

    </>
    
  )
}

export default Signup