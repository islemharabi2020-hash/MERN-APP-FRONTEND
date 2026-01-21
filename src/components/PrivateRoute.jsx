import {navigate, } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');      
    if (!token) {
        navigate('/login');
        return null;
    }   
    return children;
};