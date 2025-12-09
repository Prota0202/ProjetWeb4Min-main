import { createSignal } from "solid-js";
import { createAsync, useAction } from "@solidjs/router";
import { login } from "~/lib/user"; // Importez l'action login
import Layout from "~/components/Layout";

function Login() {
  const [loginValue, setLogin] = createSignal(""); // Utilisez login au lieu de email
  const [password, setPassword] = createSignal("");
  const [error, setError] = createSignal("");

  return (
    <Layout>
      <div class="flex justify-center items-center min-h-screen bg-gray-100">
        <div class="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
          <h1 class="text-2xl font-semibold text-center mb-6">Se connecter</h1>

          {error() && (
            <p class="text-red-500 text-sm text-center mb-4">{error()}</p>
          )}

          <form method="post" action={login}>
            <div class="mb-4">
              <label
                for="login"
                class="block text-sm font-semibold text-gray-700"
              >
                Login
              </label>
              <input
                type="text"
                id="login"
                name="login"
                placeholder="Entrez votre login"
                value={loginValue()}
                onInput={(e) => setLogin(e.target.value)}
                class="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div class="mb-6">
              <label
                for="password"
                class="block text-sm font-semibold text-gray-700"
              >
                Mot de passe
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Entrez votre mot de passe"
                value={password()}
                onInput={(e) => setPassword(e.target.value)}
                class="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              class="w-full py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Se connecter
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default Login;
