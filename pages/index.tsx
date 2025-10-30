

import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>JOTA News</title>
        <meta name="description" content="Portal de notícias do teste técnico" />
      </Head>

      <main style={{ padding: 20 }}>
        <h1>Portal de Notícias — Desafio Técnico</h1>

        <p>
          Esta é a página inicial.
        </p>

        <hr style={{ margin: "2rem 0" }} />

      </main>
    </>
  );
}

