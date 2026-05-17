import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                // Adjust this URL to your Django backend's actual endpoint
                const response = await fetch('https://alaaalgharbi.pythonanywhere.com/'); 
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setPosts(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return <div className="dashboard-container">Loading posts...</div>;
    }

    if (error) {
        return <div className="dashboard-container">Error: {error.message}</div>;
    }

    return (
        <div className="dashboard-container">
            <h2>RSVP Dashboard</h2>
            {posts.length === 0 ? (
                <p>No RSVPs found yet.</p>
            ) : (
                <table className="posts-table">
                    <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Joining Us</th>
                            <th>Side</th>
                            <th>Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map(post => (
                            <tr key={post.id}>
                                <td>{post.firstName}</td>
                                <td>{post.lastName}</td>
                                <td>{post.joiningUs ? 'Yes' : 'No'}</td>
                                <td>{post.side}</td>
                                <td>{new Date(post.created_at).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Dashboard;
