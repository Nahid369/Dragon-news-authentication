import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Homelayout from '../layouts/Homelayout/Homelayout';
import Newscategory from '../Pages/Newscategory/Newscategory';
import AuthLayout from '../layouts/AuthLayout/AuthLayout';


const routes = createBrowserRouter([
    {
        path: '/',
        element: <Homelayout />,
        children: [
            {
                path: '',
                element: <Navigate to={'/category/01'} />
            },
            { 
                path: "category/:id", // <-- fixed here
                element: <Newscategory></Newscategory>,
                loader: ({ params }) => 
                    fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`)
            }
        ]
    },
    { path: 'news', element: <p>news</p> },
    {
      path: 'auth',
      element:<AuthLayout></AuthLayout>,
      children: [
        {
            path:'/auth/login',
            element: <h2>login</h2>
        },
        {
            path:'/auth/register',
            element: <h2>Register</h2>
        }
      ]
     },
    { path: '*', element: <p>error page</p> }
]);

export default routes;