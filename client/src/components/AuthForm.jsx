import { useState } from 'react';

const initialRegister = { name: '', email: '', password: '' };
const initialLogin = { email: '', password: '' };

export default function AuthForm({ mode = 'login', onSubmit, pending }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState(isRegister ? initialRegister : initialLogin);

  const update = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="card" onSubmit={submit}>
      <h2>{isRegister ? 'Create account' : 'Welcome back'}</h2>
      <p>{isRegister ? 'Register to manage barber tokens.' : 'Log in with your credentials.'}</p>

      {isRegister && (
        <label>
          Name
          <input name="name" value={form.name} onChange={update} required />
        </label>
      )}

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={update} required />
      </label>

      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={update} minLength={6} required />
      </label>

      <button type="submit" disabled={pending}>
        {pending ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
      </button>
    </form>
  );
}
