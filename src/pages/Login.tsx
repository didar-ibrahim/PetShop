import AuthForm from '../components/auth/AuthForm';

export default function Login() {
  return (
    <div className="flex min-h-[80vh] flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-800 px-4 py-8 shadow-sm dark:shadow-slate-900/40 sm:rounded-xl sm:px-10 border border-slate-100 dark:border-slate-700 transition-colors duration-300">
          <AuthForm />
        </div>
      </div>
    </div>
  );
}
