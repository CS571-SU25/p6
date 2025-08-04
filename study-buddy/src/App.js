import React, { useState, useEffect } from 'react';

const App = () => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Introduction to React Hooks",
      body: "React Hooks allow you to use state and other React features without writing a class component. The most commonly used hooks are useState and useEffect. useState lets you add state to functional components, while useEffect lets you perform side effects."
    },
    {
      id: 2,
      title: "JavaScript Array Methods",
      body: "Important array methods to remember: map() for transforming arrays, filter() for filtering elements, reduce() for reducing array to single value, forEach() for iteration, find() for finding elements, and includes() for checking existence."
    }
  ]);

  const [currentPage, setCurrentPage] = useState('dashboard');

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    navbar: {
      backgroundColor: '#007bff',
      padding: '15px 0',
      marginBottom: '30px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    navContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    brand: {
      color: 'white',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      textDecoration: 'none',
      cursor: 'pointer'
    },
    navLinks: {
      display: 'flex',
      gap: '25px',
      listStyle: 'none',
      margin: 0,
      padding: 0
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      cursor: 'pointer',
      padding: '8px 12px',
      borderRadius: '4px',
      transition: 'background-color 0.2s'
    },
    navLinkActive: {
      backgroundColor: 'rgba(255,255,255,0.2)'
    },
    pageHeader: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '2.5rem',
      color: '#007bff',
      marginBottom: '10px',
      fontWeight: '300'
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#6c757d',
      fontWeight: '300'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '20px',
      overflow: 'hidden'
    },
    cardHeader: {
      backgroundColor: '#f8f9fa',
      padding: '15px 20px',
      borderBottom: '1px solid #dee2e6'
    },
    cardBody: {
      padding: '20px'
    },
    input: {
      width: '100%',
      padding: '12px',
      border: '1px solid #ced4da',
      borderRadius: '4px',
      fontSize: '16px',
      marginBottom: '15px',
      transition: 'border-color 0.2s',
      outline: 'none'
    },
    textarea: {
      width: '100%',
      padding: '12px',
      border: '1px solid #ced4da',
      borderRadius: '4px',
      fontSize: '16px',
      marginBottom: '15px',
      minHeight: '100px',
      resize: 'vertical',
      fontFamily: 'inherit',
      transition: 'border-color 0.2s',
      outline: 'none'
    },
    button: {
      padding: '12px 24px',
      borderRadius: '4px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '500',
      transition: 'all 0.2s',
      textDecoration: 'none',
      display: 'inline-block',
      textAlign: 'center'
    },
    buttonPrimary: {
      backgroundColor: '#007bff',
      color: 'white'
    },
    buttonSecondary: {
      backgroundColor: '#6c757d',
      color: 'white'
    },
    buttonSuccess: {
      backgroundColor: '#28a745',
      color: 'white'
    },
    buttonDanger: {
      backgroundColor: '#dc3545',
      color: 'white'
    },
    buttonOutline: {
      backgroundColor: 'transparent',
      border: '1px solid currentColor'
    },
    buttonSmall: {
      padding: '6px 12px',
      fontSize: '14px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
      gap: '20px',
      marginBottom: '20px'
    },
    noteCard: {
      height: 'fit-content',
      transition: 'transform 0.2s, box-shadow 0.2s'
    },
    noteTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#007bff',
      marginBottom: '10px'
    },
    noteBody: {
      color: '#495057',
      lineHeight: '1.6',
      marginBottom: '15px'
    },
    actions: {
      display: 'flex',
      gap: '10px',
      marginTop: 'auto'
    },
    alert: {
      padding: '15px',
      borderRadius: '4px',
      marginBottom: '15px',
      border: '1px solid transparent'
    },
    alertSuccess: {
      backgroundColor: '#d4edda',
      borderColor: '#c3e6cb',
      color: '#155724'
    },
    alertWarning: {
      backgroundColor: '#fff3cd',
      borderColor: '#ffeaa7',
      color: '#856404'
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    },
    modalContent: {
      backgroundColor: 'white',
      borderRadius: '8px',
      maxWidth: '500px',
      width: '90%',
      maxHeight: '90vh',
      overflow: 'auto'
    },
    modalHeader: {
      padding: '20px',
      borderBottom: '1px solid #dee2e6',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    modalBody: {
      padding: '20px'
    },
    modalFooter: {
      padding: '15px 20px',
      borderTop: '1px solid #dee2e6',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '10px'
    },
    fab: {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(0,123,255,0.3)',
      zIndex: 999,
      transition: 'transform 0.2s'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      color: '#6c757d'
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      fontWeight: '500',
      color: '#495057'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: '#6c757d'
    }
  };

  return (
    <div>
      <NavigationBar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        styles={styles}
      />
      <div style={styles.container}>
        {currentPage === 'dashboard' && (
          <HomePage notes={notes} setNotes={setNotes} styles={styles} />
        )}
        {currentPage === 'add' && (
          <AddNotePage notes={notes} setNotes={setNotes} styles={styles} setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'about' && (
          <AboutPage styles={styles} setCurrentPage={setCurrentPage} />
        )}
      </div>
    </div>
  );
};

const NavigationBar = ({ currentPage, setCurrentPage, styles }) => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        <div 
          style={styles.brand}
          onClick={() => setCurrentPage('dashboard')}
        >
          📚 Study Buddy
        </div>
        <ul style={styles.navLinks}>
          <li>
            <div
              style={{
                ...styles.navLink,
                ...(currentPage === 'dashboard' ? styles.navLinkActive : {})
              }}
              onClick={() => setCurrentPage('dashboard')}
            >
              Dashboard
            </div>
          </li>
          <li>
            <div
              style={{
                ...styles.navLink,
                ...(currentPage === 'add' ? styles.navLinkActive : {})
              }}
              onClick={() => setCurrentPage('add')}
            >
              Add Note
            </div>
          </li>
          <li>
            <div
              style={{
                ...styles.navLink,
                ...(currentPage === 'about' ? styles.navLinkActive : {})
              }}
              onClick={() => setCurrentPage('about')}
            >
              About
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const HomePage = ({ notes, setNotes, styles }) => {
  const [showMobileForm, setShowMobileForm] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div>
      <PageHeader title="Your Study Notes" styles={styles} />
      
      {!isMobile && (
        <AddNoteForm notes={notes} setNotes={setNotes} styles={styles} />
      )}
      
      <NoteDashboard notes={notes} setNotes={setNotes} styles={styles} />
      
      {isMobile && (
        <>
          <FloatingActionButton 
            onClick={() => setShowMobileForm(true)} 
            styles={styles}
          />
          {showMobileForm && (
            <MobileNoteModal 
              onHide={() => setShowMobileForm(false)}
              notes={notes}
              setNotes={setNotes}
              styles={styles}
            />
          )}
        </>
      )}
    </div>
  );
};

const PageHeader = ({ title, styles }) => {
  return (
    <div style={styles.pageHeader}>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.subtitle}>Organize your thoughts and study materials</p>
    </div>
  );
};

const AddNoteForm = ({ notes, setNotes, onSuccess, styles }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setAlertMessage('Please enter a title for your note.');
      setShowAlert(true);
      return;
    }

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      body: body.trim()
    };

    setNotes([newNote, ...notes]);
    setTitle('');
    setBody('');
    setAlertMessage('Note added successfully!');
    setShowAlert(true);
    
    if (onSuccess) onSuccess();

    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h5 style={{ margin: 0, fontWeight: '600' }}>✏️ Add New Note</h5>
      </div>
      <div style={styles.cardBody}>
        {showAlert && (
          <AlertComponent 
            message={alertMessage}
            type={alertMessage.includes('successfully') ? 'success' : 'warning'}
            onClose={() => setShowAlert(false)}
            styles={styles}
          />
        )}
        <div onSubmit={handleSubmit}>
          <FormInput
            label="Title"
            id="note-title"
            value={title}
            onChange={setTitle}
            placeholder="Enter note title..."
            required
            styles={styles}
          />
          <FormTextarea
            label="Content"
            id="note-body"
            value={body}
            onChange={setBody}
            placeholder="Enter your notes here..."
            rows={4}
            styles={styles}
          />
          <button 
            style={{
              ...styles.button,
              ...styles.buttonPrimary,
              width: '100%'
            }}
            onClick={handleSubmit}
            type="button"
          >
            Add Note
          </button>
        </div>
      </div>
    </div>
  );
};

const FormInput = ({ label, id, value, onChange, placeholder, required = false, styles }) => {
  return (
    <div style={{ marginBottom: '15px' }}>
      <label htmlFor={id} style={styles.label}>{label}{required && ' *'}</label>
      <input
        type="text"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        style={{
          ...styles.input,
          ':focus': { borderColor: '#007bff' }
        }}
        onFocus={(e) => e.target.style.borderColor = '#007bff'}
        onBlur={(e) => e.target.style.borderColor = '#ced4da'}
      />
    </div>
  );
};

const FormTextarea = ({ label, id, value, onChange, placeholder, rows = 3, styles }) => {
  return (
    <div style={{ marginBottom: '15px' }}>
      <label htmlFor={id} style={styles.label}>{label}</label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          ...styles.textarea,
          minHeight: `${rows * 24}px`
        }}
        onFocus={(e) => e.target.style.borderColor = '#007bff'}
        onBlur={(e) => e.target.style.borderColor = '#ced4da'}
      />
    </div>
  );
};

const AlertComponent = ({ message, type, onClose, styles }) => {
  const alertStyle = type === 'success' ? styles.alertSuccess : styles.alertWarning;
  
  return (
    <div style={{ ...styles.alert, ...alertStyle, position: 'relative' }}>
      {message}
      <button 
        onClick={onClose}
        style={{
          position: 'absolute',
          right: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          fontSize: '18px',
          cursor: 'pointer',
          opacity: 0.7
        }}
        aria-label="Close alert"
      >
        ×
      </button>
    </div>
  );
};

const NoteDashboard = ({ notes, setNotes, styles }) => {
  if (notes.length === 0) {
    return (
      <div style={styles.emptyState}>
        <h3>No notes yet!</h3>
        <p>Start by adding your first study note above.</p>
      </div>
    );
  }

  return (
    <div style={styles.grid}>
      {notes.map(note => (
        <NoteCard 
          key={note.id}
          note={note} 
          notes={notes}
          setNotes={setNotes}
          styles={styles}
        />
      ))}
    </div>
  );
};

const NoteCard = ({ note, notes, setNotes, styles }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = () => {
    setNotes(notes.filter(n => n.id !== note.id));
    setShowDeleteModal(false);
  };

  const handleEdit = (updatedNote) => {
    setNotes(notes.map(n => n.id === note.id ? updatedNote : n));
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <EditNoteForm
        note={note}
        onSave={handleEdit}
        onCancel={() => setIsEditing(false)}
        styles={styles}
      />
    );
  }

  return (
    <>
      <div 
        style={{
          ...styles.card,
          ...styles.noteCard
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }}
      >
        <div style={styles.cardBody}>
          <h3 style={styles.noteTitle}>{note.title}</h3>
          <p style={styles.noteBody}>
            {note.body.length > 150 ? `${note.body.substring(0, 150)}...` : note.body}
          </p>
          <div style={styles.actions}>
            <button
              style={{
                ...styles.button,
                ...styles.buttonSmall,
                ...styles.buttonOutline,
                color: '#007bff',
                borderColor: '#007bff'
              }}
              onClick={() => setIsEditing(true)}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#007bff';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#007bff';
              }}
            >
              ✏️ Edit
            </button>
            <button
              style={{
                ...styles.button,
                ...styles.buttonSmall,
                ...styles.buttonOutline,
                color: '#dc3545',
                borderColor: '#dc3545'
              }}
              onClick={() => setShowDeleteModal(true)}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#dc3545';
              }}
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
      
      {showDeleteModal && (
        <ConfirmDeleteModal
          onHide={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
          noteTitle={note.title}
          styles={styles}
        />
      )}
    </>
  );
};

const EditNoteForm = ({ note, onSave, onCancel, styles }) => {
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    
    onSave({
      ...note,
      title: title.trim(),
      body: body.trim()
    });
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardBody}>
        {error && (
          <AlertComponent 
            message={error}
            type="warning"
            onClose={() => setError('')}
            styles={styles}
          />
        )}
        <FormInput
          label="Title"
          id={`edit-title-${note.id}`}
          value={title}
          onChange={setTitle}
          styles={styles}
        />
        <FormTextarea
          label="Content"
          id={`edit-body-${note.id}`}
          value={body}
          onChange={setBody}
          rows={4}
          styles={styles}
        />
        <div style={styles.actions}>
          <button
            style={{
              ...styles.button,
              ...styles.buttonSmall,
              ...styles.buttonSuccess
            }}
            onClick={handleSave}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#218838'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#28a745'}
          >
            💾 Save
          </button>
          <button
            style={{
              ...styles.button,
              ...styles.buttonSmall,
              ...styles.buttonSecondary
            }}
            onClick={onCancel}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#5a6268'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#6c757d'}
          >
            ❌ Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const ConfirmDeleteModal = ({ onHide, onConfirm, noteTitle, styles }) => {
  return (
    <div style={styles.modal} onClick={onHide}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h4>Confirm Delete</h4>
          <button style={styles.closeButton} onClick={onHide} aria-label="Close">
            ×
          </button>
        </div>
        <div style={styles.modalBody}>
          <p>Are you sure you want to delete the note "{noteTitle}"? This action cannot be undone.</p>
        </div>
        <div style={styles.modalFooter}>
          <button
            style={{
              ...styles.button,
              ...styles.buttonSecondary
            }}
            onClick={onHide}
          >
            Cancel
          </button>
          <button
            style={{
              ...styles.button,
              ...styles.buttonDanger
            }}
            onClick={onConfirm}
          >
            Delete Note
          </button>
        </div>
      </div>
    </div>
  );
};

const FloatingActionButton = ({ onClick, styles }) => {
  return (
    <button
      style={styles.fab}
      onClick={onClick}
      aria-label="Add new note"
      onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
    >
      ➕
    </button>
  );
};

const MobileNoteModal = ({ onHide, notes, setNotes, styles }) => {
  return (
    <div style={styles.modal} onClick={onHide}>
      <div 
        style={{
          ...styles.modalContent,
          maxWidth: '90%',
          width: '500px'
        }} 
        onClick={(e) => e.stopPropagation()}
      >
        <div style={styles.modalHeader}>
          <h4>Add New Note</h4>
          <button style={styles.closeButton} onClick={onHide} aria-label="Close">
            ×
          </button>
        </div>
        <div style={styles.modalBody}>
          <AddNoteForm notes={notes} setNotes={setNotes} onSuccess={onHide} styles={styles} />
        </div>
      </div>
    </div>
  );
};

const AddNotePage = ({ notes, setNotes, styles, setCurrentPage }) => {
  const handleSuccess = () => {
    setTimeout(() => setCurrentPage('dashboard'), 1500);
  };

  return (
    <div>
      <PageHeader title="Add New Note" styles={styles} />
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <AddNoteForm notes={notes} setNotes={setNotes} onSuccess={handleSuccess} styles={styles} />
      </div>
    </div>
  );
};

const AboutPage = ({ styles, setCurrentPage }) => {
  return (
    <div>
      <PageHeader title="About Study Buddy" styles={styles} />
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={styles.card}>
          <div style={{ ...styles.cardBody, padding: '40px' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>📚 Welcome to Study Buddy</h2>
            <p style={{ lineHeight: '1.6', marginBottom: '25px' }}>
              Study Buddy is a streamlined note-taking application designed specifically for university students. 
              Whether you're in a lecture, study session, or group project, Study Buddy helps you capture and 
              organize information quickly and efficiently.
            </p>
            
            <h3 style={{ fontSize: '1.2rem', marginTop: '30px', marginBottom: '15px' }}>✨ Features</h3>
            <FeatureList styles={styles} />
            
            <h3 style={{ fontSize: '1.2rem', marginTop: '30px', marginBottom: '15px' }}>🎯 Perfect For</h3>
            <UseCaseList styles={styles} />
            
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button
                style={{
                  ...styles.button,
                  ...styles.buttonPrimary,
                  fontSize: '18px',
                  padding: '15px 30px'
                }}
                onClick={() => setCurrentPage('dashboard')}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#007bff'}
              >
                Start Taking Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureList = ({ styles }) => {
  const features = [
    "Quick note creation with title and content",
    "Inline editing for easy updates",
    "Confirmation dialogs to prevent accidental deletions",
    "Responsive design that works on all devices",
    "Clean, distraction-free interface",
    "Instant organization and access"
  ];

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {features.map((feature, index) => (
        <li key={index} style={{ marginBottom: '8px', display: 'flex', alignItems: 'center' }}>
          <span style={{ color: '#28a745', marginRight: '10px', fontWeight: 'bold' }}>✓</span>
          {feature}
        </li>
      ))}
    </ul>
  );
};

const UseCaseList = ({ styles }) => {
  const useCases = [
    "Lecture notes and key concepts",
    "Study session summaries",
    "Group project planning",
    "Assignment reminders",
    "Research ideas and references"
  ];

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {useCases.map((useCase, index) => (
        <li key={index} style={{ marginBottom: '8px', display: 'flex', alignItems: 'center' }}>
          <span style={{ color: '#007bff', marginRight: '10px', fontWeight: 'bold' }}>•</span>
          {useCase}
        </li>
      ))}
    </ul>
  );
};

export default App;