import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import FormField from './FormField';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';


function App() {
  const [submittedData, setSubmittedData] = useState(null);

  const {register, handleSubmit, watch, reset, formState: { errors }} = useForm({})

  const password = watch("password")

  const onSubmit = (data) => {
    console.log("Submitted Data:", data);
    setSubmittedData(data);
    toast.success("registered")
    reset()
  }

  return (
    <div className="registration-container">
      <div className="form-card">
        <h2 className="form-card__title">Регистрация</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormField label="name" type="text"
            name="name" register={register}
            error={errors.name} validation={{ required: "type name" }}/>

          <FormField
            label="Email" type="email" name="email"
            register={register} error={errors.email}
            validation={{ 
              required: "email necessary",
              validate: (v) => v.includes('@') || "email should contain @"
            }}
          />

          <FormField
            label="password" type="password"
            name="password" register={register}
            error={errors.password}
            validation={{ 
              required: "password required",
              minLength: { value: 6, message: "minimum 6 characters" }
            }}
          />

          <FormField
            label="confirm password"
            type="password"
            name="confirmPassword"
            register={register}
            error={errors.confirmPassword}
            validation={{ 
              required: "Confirm your password",
              validate: (value) => value === password || "Passwords do not match"
            }}
          />

          <button type="submit" className="form-button">Отправить</button>
        </form>
      </div>

      {submittedData && (
        <div className="result-display">
          <h3>user's data:</h3>
          <p><strong>Имя:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Пароль:</strong> {submittedData.password.replace(/./g, '*')}</p>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;