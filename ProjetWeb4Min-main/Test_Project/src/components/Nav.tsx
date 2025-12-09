import { createAsync, useLocation } from "@solidjs/router";
import { Show } from "solid-js";
import { getUser, logout } from "~/lib/user";

export default function Nav() {
  const user = createAsync(() => getUser());
  const location = useLocation();
  const active = (path: string) =>
    path == location.pathname
      ? "border-sky-600"
      : "border-transparent hover:border-sky-600";

  return (
    <nav class="bg-sky-800">
      <ul class="container flex items-center justify-between p-3 text-gray-200">
        <div class="flex">
          <li class={`border-b-2 ${active("/")} mx-1.5 sm:mx-6`}>
            <a href="/">Classement</a>
          </li>
          <li class={`border-b-2 ${active("/calendar")} mx-1.5 sm:mx-6`}>
            <a href="/CalendarPage">Calendar</a>
          </li>
          <li class={`border-b-2 ${active("/cup")} mx-1.5 sm:mx-6`}>
            <a href="/cup">Cup</a>
          </li>
          <Show when={user()}>
            <li class={`border-b-2 ${active("/AdminScore")} mx-1.5 sm:mx-6`}>
              <a href="/AdminScore">AdminScore</a>
            </li>
          </Show>
          <Show when={user()}>
            <li class={`border-b-2 ${active("/AdminScore")} mx-1.5 sm:mx-6`}>
              <a href="/AdminCup">AdminCup</a>
            </li>
          </Show>
        </div>
        {user() ? (
          <li class="border-b-2 mx-1.5 sm:mx-6">
            <form method="post" action={logout}>
              <button type="submit" class="text-red-500 hover:text-red-700">
                Logout
              </button>
            </form>
          </li>
        ) : (
          <li class="border-b-2 mx-1.5 sm:mx-6">
            <a href="/login">Login</a>
          </li>
        )}
      </ul>
    </nav>
  );
}
