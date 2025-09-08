import 'bootstrap/dist/css/bootstrap.min.css';
import '../public/css/style.css';
import '../public/fontawesome/css/all.min.css';
import MainLayout from '../components/layout/MainLayout';
import Head from 'next/head';


function MyApp({ Component, pageProps }) {
    return (
                <MainLayout>
                    <Head>
                        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
                        <title>Job Application</title>
                        <meta charset="UTF-8" />
                        <meta name="keywords" content="Jobs teknorix" />
                        <meta name="author" content="jobs teknorix" />
                        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                        <meta name="title" content="Job Application | Custom Fiberglass Boats & Marine Services" />
                        <meta name="description" content="jobs teknorix" />
                        <meta name="robots" content="index, follow" />
                        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
                        <meta name="language" content="English" />
                        <meta name="revisit-after" content="15 days" />
                    </Head>
                    <Component {...pageProps} />
                </MainLayout>

    )

}


export default (MyApp)