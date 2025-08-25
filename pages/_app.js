// pages/_app.js

import '../styles/globals.css';  // fixed import path
import { Provider } from 'react-redux';
import { wrapper } from '../store/index';  // fixed import path
import Navbar from '../components/Navbar';  // fixed import path

function MyApp({ Component, ...rest }) {
  const { store, props } = wrapper.useWrappedStore(rest);

  return (
    <Provider store={store}>
      <Navbar />
      <Component {...props.pageProps} />
    </Provider>
  );
}

export default MyApp;
