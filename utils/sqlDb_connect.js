const mysql = require('mysql2/promise');

export class sqlDb_connect {

    // Create a function to connect to the MySQL database
    async connectToDatabase() {
        const connection = await mysql.createConnection({
            host: 'localhost',     
            user: 'yourUsername',   
            password: 'yourPassword', 
            database: 'yourDatabase' 
        });
        return connection;
    }

}



