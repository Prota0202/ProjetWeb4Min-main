import { A } from "@solidjs/router";
import Counter from "~/components/Counter";
import Layout from "~/components/Layout";
import Nav from "~/components/Nav";
import TableauClassement from "~/components/Table";

export default function Home() {
  return (
    <Layout>
      <main class="text-center mx-auto text-gray-700 p-4">
        <TableauClassement />
      </main>
    </Layout>
  );
}
