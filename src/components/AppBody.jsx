import React, { useContext } from 'react';
import { SessionContext } from '../context/SessionContext';
import Error from './Error';
import Home from './Home';
import Profile from './Profile';
import About from './About';

function AppBody() {
  const [session] = useContext(SessionContext);

  const routes = {
    error: <Error />,
    home: <Home />,
    profile: <Profile />,
    about: <About />,
  };
  
  return routes[session.page] ?? routes.error;
}

export default AppBody;