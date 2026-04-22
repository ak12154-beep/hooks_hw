import React from 'react';

const FormField = ({ label, type, name, register, validation, error }) => {
  return (
    <div className="form-group">
      <label className="form-group__label">{label}</label>
      <input type={type} className={`form-group__input ${error ?         'form-group__input--error' : ''}`} {...register(name, validation)}/>
      {error && <p className="form-group__error-msg">{error.message}</p>}
    </div>
  );
};

export default FormField;