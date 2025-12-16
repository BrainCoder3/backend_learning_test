import mysql from 'mysql2/promise';


const dbConfig ={
    host : process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,


};
console.log('DB Config Lu:', dbConfig.user, dbConfig.host, dbConfig.database);
let connection;
async function connectDB() {
    if (connection) {
        console.log('connexion DB réutilisée');
        return;
    }
    
    try {
        connection =await mysql.createConnection(dbConfig);
        console.log('Nouvelle connexion à la base de données réussie.');
    } catch (error) {
        console.error('ERREUR DE CONNEXION À MYSQL:', error);
        throw error;
    }
}

export {connectDB, connection};