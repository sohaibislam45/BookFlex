import React from 'react';
import { createBrowserRouter } from "react-router-dom";
import Root from '../components/pages/Root/Root';
import Errorpage from '../components/pages/Errorpage/Errorpage';
import Home from '../components/pages/Home/Home';
import ListedBooks from '../components/pages/ListedBooks/ListedBooks';
import PageToRead from '../components/pages/PageToRead/PageToRead';
import BookDetails from '../components/pages/BookDetails/BookDetails';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <Errorpage></Errorpage>
        ,
        children: [
            {
                index: true,
                loader: async () => {
                    const res = await fetch('booksData.json');
                    return res.json();
                },
                path: "/",
                Component: Home
            },
            {
                path: '/',
                Component: Home
            },
            {
                path: '/listedBooks',
                Component: ListedBooks
            },
            {
                path: '/pageToRead',
                Component: PageToRead
            },
            {
                path: '/bookDetails/:id',
                loader: async () => {
                    const res = await fetch('booksData.json');
                    return res.json();
                },
                Component: BookDetails
            }

        ]
    },
]);