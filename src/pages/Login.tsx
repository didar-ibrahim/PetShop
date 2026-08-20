import AuthForm from '../components/auth/AuthForm';

export default function Login() {
  return (
    <div className="flex min-h-[80vh] flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white px-4 py-8 shadow-sm sm:rounded-xl sm:px-10 border border-slate-100">
          <AuthForm />
        </div>
      </div>
    </div>
  );
}
