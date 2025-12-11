import React, { useState, useEffect } from 'react';
import apiClient from '../utils/api'; 
import { useAuth } from '../context/AuthContext';
import "../assets/css/base.css"
import "../assets/css/funfacts.css"
import "../assets/css/comments.css";

const Comments = () => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const { isAuthenticated, user } = useAuth();

    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editText, setEditText] = useState('');

    
    // READ - GET /api/comments
    const fetchComments = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await apiClient.get('/comments'); 
            setComments(response.data);
        } catch (err) {
            setError('Error al cargar los comentarios.');
            console.error('Error fetching comments:', err);
            setComments([]);
        } finally {
            setLoading(false);
        }
    };

    // cargar los comentarios al montar el componente
    useEffect(() => {
        fetchComments();
    }, []);
    
    // CREATE - POST /api/comments
    const handleCreateComment = async (e) => {
        e.preventDefault();
        //setError(null);

        // doble chequeo autenticacion
        if (!isAuthenticated) {
            setError("Debes iniciar sesión para publicar un comentario.");
            return;
        }

        try {
            const currentFunFactId = funFact._id;

            const commentContent = newCommentText;

            const response = await apiClient.post('/comments', { 
                content: commentContent,
                funFactId: currentFunFactId,
            }); 
            
            setComments([...comments, response.data]);
            setNewComment('');
            
        } catch (err) {
            const msg = err.response?.data?.message || "Fallo al crear el comentario.";
            setError(msg);
        }
    };

    // DELETE - DELETE /api/comments/:id
    const handleDeleteComment = async (commentId) => {
        if (!window.confirm("¿Estás seguro de que quieres eliminar este comentario?")) {
            return;
        }

        setError(null);
        try {
            await apiClient.delete(`/comments/${commentId}`); 
            
            setComments(comments.filter(c => c._id !== commentId));
            
            console.log("Comentario eliminado con éxito.");

        } catch (err) {
            const msg = err.response?.data?.message || "Fallo al eliminar el comentario. (¿Es tuyo?)";
            setError(msg);
        }
    };
    
    // UPDATE - PUT /api/comments/:id
    
    const startEdit = (comment) => {
        setEditingCommentId(comment._id);
        setEditText(comment.content);
    };

    const cancelEdit = () => {
        setEditingCommentId(null);
        setEditText('');
    };

    const handleUpdateComment = async (e, commentId) => {
        e.preventDefault();
        setError(null);

        try {
            const response = await apiClient.put(`/comments/${commentId}`, { 
                content: editText 
            });
            
            setComments(comments.map(c => 
                c._id === commentId ? response.data : c
            ));
            
            cancelEdit(); 
            
        } catch (err) {
            const msg = err.response?.data?.message || "Fallo al editar el comentario. (¿Es tuyo?)";
            setError(msg);
        }
    };

    return (
        <div className="comments-integration">
            <h3>Sección de Comentarios ({comments.length})</h3>
            
            {loading && <p>Cargando comentarios...</p>}
            {error && <p className="error">{error}</p>}

            {isAuthenticated ? (
                <form className="comment-form" onSubmit={handleCreateComment}>
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Escribe tu comentario..."
                        required
                    />
                    <button type="submit">Comentar</button>
                </form>
            ) : (
                <p>Inicia sesión para dejar un comentario.</p>
            )}

            {/* listado comentarios */}
            <div className="comment-list">
                {!loading && comments.map((comment) => (
                    <div key={comment._id} className="comment-item">
                        {/* logica edicion */}
                        {editingCommentId === comment._id ? (
                            // edit
                            <form onSubmit={(e) => handleUpdateComment(e, comment._id)}>
                                <textarea
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    required
                                />
                                <button type="submit">Guardar</button>
                                <button type="button" onClick={cancelEdit}>Cancelar</button>
                            </form>
                        ) : (
                            // modo lectura
                            <p>{comment.content}</p>
                        )}
                        
                        <small>Publicado por: {comment.author?.email || 'Anónimo'}</small>
                        
                        
                        {isAuthenticated && user && comment.author?._id === user._id && editingCommentId !== comment._id && (
                            <div className="comment-actions">
                                <button onClick={() => startEdit(comment)}>Editar</button>
                                <button onClick={() => handleDeleteComment(comment._id)}>Borrar</button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Comments;