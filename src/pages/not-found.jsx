import { Link } from "react-router";

const NotFoundPage = () => {
    return ( <div>
        <div style={styles.container}>
            <h1 style={styles.title}>404 - Not Found</h1>
            <p style={styles.message}>Sorry, the page you are looking for does not exist.</p>
            <Link to="/" style={styles.link}>Go back to the homepage
            </Link>
        </div>
    </div> );
}

const styles = {
    container:{
        textAlign: 'center',
        padding: '80px 20px',
        color: '#fff'
    },
    title: {
        fontSize: '72px',
        marginBottom: '20px',

    },
    message: {
        fontSize: '18px',
        marginBottom: '30px',
    },
    link: {
        textDecoration: 'none',
        color: '#007bff',
        fontWeight: 'bold',
    }
}
 
export default NotFoundPage;