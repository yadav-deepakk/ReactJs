import React from 'react'

const Login = () => {

  
  return (
    <>
      <div></div>
      <div>
        <form>
          <div>
            <label htmlFor="email">Email</label>
            <input type="text" name="Email" id="Email" placeholder='enter your Email'/>
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="text" name="password" id="password" placeholder='enter your password'/>
          </div>
          <div>
            <input type="submit" value="submit" />
            <input type="reset" value="reset" />
          </div>
        </form>
      </div>
    </>
  )
}

export default Login