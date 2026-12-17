import { useState } from "react";
import { useForm } from "react-hook-form";
import "./SignUpForm.css";

export default function SignUpForm() {

  const { register, handleSubmit, formState: {errors} } = useForm();
  
  function onSubmit(data) {
    data.preventDefault();
  }
  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h1>Sign up</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Name:
            <input type="text" placeholder="Enter name..."   {...register("name"), {required: "Please Enter your name"}}/>
           
          </label>
          {errors.name && <p style={{color: "crimson"}}>{ errors.name.message}</p> }
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Email:
            <input type="email" placeholder="you@example.com" {...register("email"), {required: "Email is required"}}  />
             {errors.email && <p style={{color: "crimson"}}>{ errors.email.message}</p> }
          </label>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Password:
            <input type="text" placeholder="Enter password*****" {...register("password"), {
              required: "Enter password",
              minLength: {
                value: 4,
                message: "Password must be atleast 4 characters"
              },
              maxLength: {
                value: 12,
                message: "Password must be atmost 12 characters"
              }

            }} />
            
          </label>
            {errors.password && <p style={{color: "crimson"}}>{ errors.password.message}</p> }
        </div>
        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
